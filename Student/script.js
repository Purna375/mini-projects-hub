// Global variables for persistent storage
let students = [];
let attendance = [];
let editingStudentId = null;

// Storage functions
function saveToStorage() {
    try {
        localStorage.setItem('nexus_students', JSON.stringify(students));
        localStorage.setItem('nexus_attendance', JSON.stringify(attendance));
    } catch (error) {
        console.error('Error saving to localStorage:', error);
    }
}

function loadFromStorage() {
    try {
        const savedStudents = localStorage.getItem('nexus_students');
        const savedAttendance = localStorage.getItem('nexus_attendance');
        
        if (savedStudents) {
            students = JSON.parse(savedStudents);
        }
        
        if (savedAttendance) {
            attendance = JSON.parse(savedAttendance);
        }
    } catch (error) {
        console.error('Error loading from localStorage:', error);
        students = [];
        attendance = [];
    }
}

// Initialize the app
document.addEventListener("DOMContentLoaded", function () {
    // Load data from localStorage first
    loadFromStorage();
    
    // Set today's date as default
    document.getElementById("attendanceDate").value = new Date().toISOString().split("T")[0];
    
    // Initialize dashboard
    updateDashboard();
    loadStudents();
    loadAttendanceForDate();
    loadRecords();
    populateFilters();
});

// Sidebar toggle
function toggleSidebar() {
    document.querySelector('.sidebar').classList.toggle('collapsed');
}

// Page navigation
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    document.getElementById(pageId).classList.add('active');
    
    // Update navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[onclick="showPage('${pageId}')"]`).classList.add('active');
    
    // Update page title
    const titles = {
        'dashboard': 'Dashboard',
        'students': 'Student Management',
        'attendance': 'Mark Attendance',
        'records': 'Attendance Records'
    };
    document.querySelector('.page-title').textContent = titles[pageId];
    
    // Update page-specific content
    if (pageId === 'dashboard') {
        updateDashboard();
    } else if (pageId === 'students') {
        loadStudents();
    } else if (pageId === 'attendance') {
        loadAttendanceForDate();
    } else if (pageId === 'records') {
        loadRecords();
    }
}

// Student management functions
function showAddStudentModal() {
    editingStudentId = null;
    document.getElementById('studentModalTitle').textContent = 'Add New Student';
    document.getElementById('studentForm').reset();
    document.getElementById('studentModal').classList.add('show');
}

function editStudent(id) {
    const student = students.find(s => s.id === id);
    if (student) {
        editingStudentId = id;
        document.getElementById('studentModalTitle').textContent = 'Edit Student';
        document.getElementById('studentName').value = student.name;
        document.getElementById('studentRoll').value = student.rollNo;
        document.getElementById('studentClass').value = student.class;
        document.getElementById('studentSection').value = student.section;
        document.getElementById('studentEmail').value = student.email || '';
        document.getElementById('studentModal').classList.add('show');
    }
}

function deleteStudent(id) {
    if (confirm('Are you sure you want to delete this student?')) {
        students = students.filter(s => s.id !== id);
        attendance = attendance.filter(a => a.studentId !== id);
        saveToStorage(); // Save changes
        loadStudents();
        updateDashboard();
        populateFilters();
    }
}

function closeModal() {
    document.getElementById('studentModal').classList.remove('show');
}

// Handle student form submission
document.getElementById('studentForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('studentName').value.trim();
    const rollNo = document.getElementById('studentRoll').value.trim();
    const studentClass = document.getElementById('studentClass').value.trim();
    const section = document.getElementById('studentSection').value.trim();
    const email = document.getElementById('studentEmail').value.trim();

    // Validation
    if (!name || !rollNo || !studentClass || !section) {
        alert('Please fill in all required fields!');
        return;
    }

    // Check for duplicate roll number
    const existingStudent = students.find(s => s.rollNo === rollNo && s.id !== editingStudentId);
    if (existingStudent) {
        alert('Roll number already exists!');
        return;
    }

    const studentData = {
        id: editingStudentId || Date.now().toString(),
        name,
        rollNo,
        class: studentClass,
        section,
        email,
        createdAt: editingStudentId ? students.find(s => s.id === editingStudentId).createdAt : new Date().toISOString()
    };

    if (editingStudentId) {
        const index = students.findIndex(s => s.id === editingStudentId);
        students[index] = studentData;
    } else {
        students.push(studentData);
    }

    saveToStorage(); // Save changes
    closeModal();
    loadStudents();
    updateDashboard();
    populateFilters();
    showSuccessMessage('Student saved successfully!');
});

// Load and display students
function loadStudents() {
    const tbody = document.getElementById('studentsTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    if (students.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 20px;">No students found. Add your first student!</td></tr>';
        return;
    }

    students.forEach(student => {
        const attendancePercent = calculateAttendancePercentage(student.id);
        const row = `
            <tr>
                <td>
                    <div class="student-info">
                        <div class="student-avatar">
                            <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=6366f1&color=fff" alt="${student.name}">
                        </div>
                        <div class="student-details">
                            <div class="student-name">${student.name}</div>
                            <div class="student-email">${student.email || 'No email'}</div>
                        </div>
                    </div>
                </td>
                <td>${student.rollNo}</td>
                <td>${student.class}</td>
                <td>${student.section}</td>
                <td>
                    <div class="attendance-badge ${attendancePercent >= 90 ? 'success' : attendancePercent >= 75 ? 'warning' : 'danger'}">
                        ${attendancePercent}%
                    </div>
                </td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-icon primary" onclick="editStudent('${student.id}')" title="Edit">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn-icon danger" onclick="deleteStudent('${student.id}')" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// Filter students
function filterStudents() {
    const searchTerm = document.getElementById('studentSearch').value.toLowerCase();
    const classFilter = document.getElementById('classFilter').value;

    const filteredStudents = students.filter(student => {
        const matchesSearch = student.name.toLowerCase().includes(searchTerm) || 
                             student.rollNo.toLowerCase().includes(searchTerm);
        const matchesClass = !classFilter || student.class === classFilter;
        return matchesSearch && matchesClass;
    });

    const tbody = document.getElementById('studentsTableBody');
    tbody.innerHTML = '';

    if (filteredStudents.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 20px;">No students match your search criteria.</td></tr>';
        return;
    }

    filteredStudents.forEach(student => {
        const attendancePercent = calculateAttendancePercentage(student.id);
        const row = `
            <tr>
                <td>
                    <div class="student-info">
                        <div class="student-avatar">
                            <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=6366f1&color=fff" alt="${student.name}">
                        </div>
                        <div class="student-details">
                            <div class="student-name">${student.name}</div>
                            <div class="student-email">${student.email || 'No email'}</div>
                        </div>
                    </div>
                </td>
                <td>${student.rollNo}</td>
                <td>${student.class}</td>
                <td>${student.section}</td>
                <td>
                    <div class="attendance-badge ${attendancePercent >= 90 ? 'success' : attendancePercent >= 75 ? 'warning' : 'danger'}">
                        ${attendancePercent}%
                    </div>
                </td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-icon primary" onclick="editStudent('${student.id}')" title="Edit">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn-icon danger" onclick="deleteStudent('${student.id}')" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// Attendance functions
function loadAttendanceForDate() {
    const selectedDate = document.getElementById('attendanceDate').value;
    const classFilter = document.getElementById('attendanceClassFilter').value;
    const attendanceList = document.getElementById('attendanceList');

    if (!attendanceList) return;

    const filteredStudents = students.filter(student => 
        !classFilter || student.class === classFilter
    );

    attendanceList.innerHTML = '';

    if (filteredStudents.length === 0) {
        attendanceList.innerHTML = '<div style="text-align: center; padding: 20px;">No students found for the selected class.</div>';
        return;
    }

    filteredStudents.forEach(student => {
        const existingAttendance = attendance.find(a => 
            a.studentId === student.id && a.date === selectedDate
        );

        const item = document.createElement('div');
        item.className = 'attendance-card';
        item.innerHTML = `
            <div class="student-info">
                <div class="student-avatar">
                    <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=6366f1&color=fff" alt="${student.name}">
                </div>
                <div class="student-details">
                    <div class="student-name">${student.name}</div>
                    <div class="student-meta">Roll: ${student.rollNo} • Class: ${student.class}-${student.section}</div>
                </div>
            </div>
            <div class="attendance-toggle">
                <button class="toggle-btn present ${existingAttendance?.status === 'Present' ? 'active' : ''}" 
                        onclick="toggleAttendance('${student.id}', 'Present')">
                    <i class="fas fa-check"></i>
                    Present
                </button>
                <button class="toggle-btn absent ${existingAttendance?.status === 'Absent' ? 'active' : ''}" 
                        onclick="toggleAttendance('${student.id}', 'Absent')">
                    <i class="fas fa-times"></i>
                    Absent
                </button>
            </div>
        `;
        attendanceList.appendChild(item);
    });

    updateAttendanceSummary(selectedDate, classFilter);
}

function toggleAttendance(studentId, status) {
    const selectedDate = document.getElementById('attendanceDate').value;

    // Remove existing attendance for this student on this date
    attendance = attendance.filter(a => 
        !(a.studentId === studentId && a.date === selectedDate)
    );

    // Add new attendance record
    attendance.push({
        id: Date.now().toString(),
        studentId,
        date: selectedDate,
        status,
        timestamp: new Date().toISOString()
    });

    saveToStorage(); // Save changes
    
    // Update UI
    loadAttendanceForDate();
    updateDashboard();
}

function updateAttendanceSummary(selectedDate, classFilter) {
    const filteredStudents = students.filter(student => 
        !classFilter || student.class === classFilter
    );

    const todayAttendance = attendance.filter(a => a.date === selectedDate);
    const presentCount = todayAttendance.filter(a => a.status === 'Present').length;
    const absentCount = todayAttendance.filter(a => a.status === 'Absent').length;

    const summaryItems = document.querySelectorAll('.attendance-summary .summary-item');
    if (summaryItems.length >= 2) {
        summaryItems[0].querySelector('.summary-value').textContent = presentCount;
        summaryItems[1].querySelector('.summary-value').textContent = absentCount;
    }
}

function filterAttendanceStudents() {
    loadAttendanceForDate();
}

function saveAttendance() {
    saveToStorage(); // Ensure data is saved
    showSuccessMessage('Attendance saved successfully!');
    updateDashboard();
}

// Dashboard functions
function updateDashboard() {
    const today = new Date().toISOString().split('T')[0];
    const todayAttendance = attendance.filter(a => a.date === today);

    const totalStudents = students.length;
    const presentToday = todayAttendance.filter(a => a.status === 'Present').length;
    const absentToday = todayAttendance.filter(a => a.status === 'Absent').length;
    const attendancePercent = totalStudents > 0 ? Math.round((presentToday / totalStudents) * 100) : 0;

    // Update stats
    document.getElementById('totalStudents').textContent = totalStudents;
    document.getElementById('todayPresent').textContent = presentToday;
    document.getElementById('todayAbsent').textContent = absentToday;
    document.getElementById('attendancePercentage').textContent = attendancePercent + '%';

    // Update recent activity
    updateRecentActivity();
}

function updateRecentActivity() {
    const recentActivity = document.getElementById('recentActivity');
    if (!recentActivity) return;

    const recentRecords = attendance
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
        .slice(0, 5);

    if (recentRecords.length === 0) {
        recentActivity.innerHTML = `
            <div class="activity-item">
                <div class="activity-icon primary">
                    <i class="fas fa-info-circle"></i>
                </div>
                <div class="activity-content">
                    <p>No recent activity</p>
                    <span class="activity-time">Start by adding students and marking attendance</span>
                </div>
            </div>
        `;
        return;
    }

    recentActivity.innerHTML = recentRecords.map(record => {
        const student = students.find(s => s.id === record.studentId);
        if (!student) return '';

        const iconClass = record.status === 'Present' ? 'success' : 'danger';
        const icon = record.status === 'Present' ? 'check' : 'times';
        const timeAgo = getTimeAgo(record.timestamp);

        return `
            <div class="activity-item">
                <div class="activity-icon ${iconClass}">
                    <i class="fas fa-${icon}"></i>
                </div>
                <div class="activity-content">
                    <p>${student.name} marked ${record.status.toLowerCase()}</p>
                    <span class="activity-time">${timeAgo}</span>
                </div>
            </div>
        `;
    }).join('');
}

// Records functions
function loadRecords() {
    const tbody = document.getElementById('recordsTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    if (attendance.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 20px;">No attendance records found.</td></tr>';
        return;
    }

    const sortedAttendance = attendance.sort((a, b) => new Date(b.date) - new Date(a.date));

    sortedAttendance.forEach(record => {
        const student = students.find(s => s.id === record.studentId);
        if (student) {
            const statusClass = record.status === 'Present' ? 'success' : 'danger';
            const row = `
                <tr>
                    <td>${new Date(record.date).toLocaleDateString()}</td>
                    <td>${student.name}</td>
                    <td>${student.class}</td>
                    <td>${student.rollNo}</td>
                    <td>
                        <span class="status-badge ${record.status.toLowerCase()}">
                            ${record.status}
                        </span>
                    </td>
                </tr>
            `;
            tbody.innerHTML += row;
        }
    });
}

function filterRecords() {
    const dateFilter = document.getElementById('recordsDateFilter').value;
    const classFilter = document.getElementById('recordsClassFilter').value;
    const studentFilter = document.getElementById('recordsStudentFilter').value;

    const filteredRecords = attendance.filter(record => {
        const student = students.find(s => s.id === record.studentId);
        if (!student) return false;

        const matchesDate = !dateFilter || record.date === dateFilter;
        const matchesClass = !classFilter || student.class === classFilter;
        const matchesStudent = !studentFilter || record.studentId === studentFilter;

        return matchesDate && matchesClass && matchesStudent;
    });

    const tbody = document.getElementById('recordsTableBody');
    tbody.innerHTML = '';

    if (filteredRecords.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 20px;">No records match your filter criteria.</td></tr>';
        return;
    }

    filteredRecords
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .forEach(record => {
            const student = students.find(s => s.id === record.studentId);
            const row = `
                <tr>
                    <td>${new Date(record.date).toLocaleDateString()}</td>
                    <td>${student.name}</td>
                    <td>${student.class}</td>
                    <td>${student.rollNo}</td>
                    <td>
                        <span class="status-badge ${record.status.toLowerCase()}">
                            ${record.status}
                        </span>
                    </td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
}

// Utility functions
function calculateAttendancePercentage(studentId) {
    const studentAttendance = attendance.filter(a => a.studentId === studentId);
    if (studentAttendance.length === 0) return 0;

    const presentCount = studentAttendance.filter(a => a.status === 'Present').length;
    return Math.round((presentCount / studentAttendance.length) * 100);
}

function populateFilters() {
    // Get unique classes
    const classes = [...new Set(students.map(s => s.class))].sort();

    // Populate class filters
    const classFilters = ['classFilter', 'attendanceClassFilter', 'recordsClassFilter'];
    classFilters.forEach(filterId => {
        const select = document.getElementById(filterId);
        if (select) {
            const currentValue = select.value;
            select.innerHTML = '<option value="">All Classes</option>';
            classes.forEach(className => {
                select.innerHTML += `<option value="${className}">${className}</option>`;
            });
            select.value = currentValue;
        }
    });

    // Populate student filter for records
    const studentSelect = document.getElementById('recordsStudentFilter');
    if (studentSelect) {
        const currentStudentValue = studentSelect.value;
        studentSelect.innerHTML = '<option value="">All Students</option>';
        students.forEach(student => {
            studentSelect.innerHTML += `<option value="${student.id}">${student.name} (${student.rollNo})</option>`;
        });
        studentSelect.value = currentStudentValue;
    }
}

// Export to CSV
function exportToCSV() {
    if (attendance.length === 0) {
        alert('No attendance data to export!');
        return;
    }

    const csvData = [];
    csvData.push(['Date', 'Student Name', 'Roll Number', 'Class', 'Section', 'Status']);

    attendance.forEach(record => {
        const student = students.find(s => s.id === record.studentId);
        if (student) {
            csvData.push([
                record.date,
                student.name,
                student.rollNo,
                student.class,
                student.section,
                record.status
            ]);
        }
    });

    const csvContent = csvData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance_report_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    showSuccessMessage('Attendance data exported successfully!');
}

// Clear all data function (optional - for testing)
function clearAllData() {
    if (confirm('Are you sure you want to clear all data? This cannot be undone!')) {
        localStorage.removeItem('nexus_students');
        localStorage.removeItem('nexus_attendance');
        students = [];
        attendance = [];
        updateDashboard();
        loadStudents();
        loadAttendanceForDate();
        loadRecords();
        populateFilters();
        showSuccessMessage('All data cleared successfully!');
    }
}

// Utility functions
function getTimeAgo(timestamp) {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInSeconds = Math.floor((now - time) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    return `${Math.floor(diffInSeconds / 86400)} days ago`;
}

function showSuccessMessage(message) {
    // Create a simple toast notification
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        z-index: 10000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideIn 0.3s ease-out;
    `;
    toast.textContent = message;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
        style.remove();
    }, 3000);
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('studentModal');
    if (event.target === modal) {
        closeModal();
    }
};

// Handle escape key to close modal
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});