// GitHub Profile Explorer JavaScript
class GitHubProfileExplorer {
    constructor() {
        this.apiUrl = 'https://api.github.com';
        this.currentUser = null;
        this.currentRepos = null;
        this.init();
    }

    init() {
        this.initializeTheme();
        this.bindEvents();
        this.animateHero();
    }

    // Theme Management
    initializeTheme() {
        const savedTheme = localStorage.getItem('github-explorer-theme');
        const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        const theme = savedTheme || systemTheme;
        
        this.setTheme(theme);
        
        // Listen for system theme changes
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!localStorage.getItem('github-explorer-theme')) {
                this.setTheme(e.matches ? 'dark' : 'light');
            }
        });
    }

    setTheme(theme) {
        const body = document.body;
        const html = document.documentElement;
        
        if (theme === 'dark') {
            body.classList.add('dark');
            html.classList.add('dark');
        } else {
            body.classList.remove('dark');
            html.classList.remove('dark');
        }
        
        localStorage.setItem('github-explorer-theme', theme);
    }

    toggleTheme() {
        const currentTheme = document.body.classList.contains('dark') ? 'dark' : 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
    }

    // Event Binding
    bindEvents() {
        const themeToggle = document.getElementById('themeToggle');
        const fetchBtn = document.getElementById('fetchBtn');
        const usernameInput = document.getElementById('username');
        const retryBtn = document.getElementById('retryBtn');

        themeToggle.addEventListener('click', () => this.toggleTheme());
        fetchBtn.addEventListener('click', () => this.fetchProfile());
        retryBtn.addEventListener('click', () => this.fetchProfile());
        
        usernameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.fetchProfile();
            }
        });

        // Add input validation
        usernameInput.addEventListener('input', (e) => {
            const value = e.target.value.trim();
            const isValid = this.validateUsername(value);
            
            if (value && !isValid) {
                e.target.setCustomValidity('Please enter a valid GitHub username');
            } else {
                e.target.setCustomValidity('');
            }
        });
    }

    // Hero Animation
    animateHero() {
        const particles = document.querySelectorAll('.particle');
        particles.forEach((particle, index) => {
            particle.style.animationDelay = `${index * -1.5}s`;
        });
    }

    // Validation
    validateUsername(username) {
        const regex = /^[a-zA-Z0-9]([a-zA-Z0-9-])*[a-zA-Z0-9]$|^[a-zA-Z0-9]$/;
        return regex.test(username) && username.length <= 39;
    }

    // State Management
    showLoading() {
        this.hideAllSections();
        document.getElementById('loader').classList.remove('hidden');
    }

    showProfile() {
        this.hideAllSections();
        const container = document.getElementById('profileContainer');
        container.classList.remove('hidden');
        container.classList.add('fade-in');
    }

    showError(message) {
        this.hideAllSections();
        const errorContainer = document.getElementById('errorContainer');
        const errorMessage = document.getElementById('errorMessage');
        
        errorMessage.textContent = message;
        errorContainer.classList.remove('hidden');
        errorContainer.classList.add('fade-in');
    }

    hideAllSections() {
        const sections = ['loader', 'profileContainer', 'errorContainer'];
        sections.forEach(section => {
            const element = document.getElementById(section);
            element.classList.add('hidden');
            element.classList.remove('fade-in');
        });
    }

    // API Calls
    async fetchProfile() {
        const username = document.getElementById('username').value.trim();
        
        if (!username) {
            this.showError('Please enter a GitHub username');
            return;
        }

        if (!this.validateUsername(username)) {
            this.showError('Please enter a valid GitHub username');
            return;
        }

        this.showLoading();

        try {
            const [userResponse, reposResponse] = await Promise.all([
                fetch(`${this.apiUrl}/users/${username}`),
                fetch(`${this.apiUrl}/users/${username}/repos?sort=updated&per_page=100`)
            ]);

            if (!userResponse.ok) {
                throw new Error(
                    userResponse.status === 404 
                        ? 'User not found. Please check the username and try again.' 
                        : `Failed to fetch user data (${userResponse.status})`
                );
            }

            if (!reposResponse.ok) {
                throw new Error(`Failed to fetch repositories (${reposResponse.status})`);
            }

            const userData = await userResponse.json();
            const reposData = await reposResponse.json();

            this.currentUser = userData;
            this.currentRepos = reposData;

            this.displayProfile(userData, reposData);
            this.showProfile();

        } catch (error) {
            console.error('Error fetching profile:', error);
            this.showError(error.message || 'An unexpected error occurred. Please try again.');
        }
    }

    // Display Functions
    displayProfile(user, repos) {
        this.displayUserInfo(user);
        this.displayRepositories(repos);
    }

    displayUserInfo(user) {
        // Avatar and basic info
        const avatar = document.getElementById('avatar');
        avatar.src = user.avatar_url;
        avatar.alt = `${user.login}'s avatar`;

        document.getElementById('name').textContent = user.name || user.login;
        document.getElementById('usernameDisplay').textContent = `@${user.login}`;
        document.getElementById('bio').textContent = user.bio || 'This developer prefers to let their code do the talking.';

        // Stats
        document.getElementById('followers').textContent = this.formatNumber(user.followers);
        document.getElementById('following').textContent = this.formatNumber(user.following);
        document.getElementById('reposCount').textContent = this.formatNumber(user.public_repos);

        // Additional info
        document.getElementById('location').textContent = user.location || 'Location not specified';
        document.getElementById('company').textContent = user.company || 'Independent Developer';
        
        // Join date
        const joinDate = new Date(user.created_at).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        document.getElementById('joinDate').textContent = `Joined ${joinDate}`;

        // Blog/Website
        const blogElement = document.getElementById('blog');
        const blogContainer = blogElement.parentElement;
        
        if (user.blog) {
            const blogUrl = user.blog.startsWith('http') ? user.blog : `https://${user.blog}`;
            blogElement.href = blogUrl;
            blogElement.textContent = user.blog;
            blogContainer.style.display = 'flex';
        } else {
            blogContainer.style.display = 'none';
        }

        // Social links
        this.displaySocialLinks(user);
    }

    displaySocialLinks(user) {
        const socialLinks = document.getElementById('socialLinks');
        socialLinks.innerHTML = '';

        // GitHub profile link
        const githubLink = this.createSocialLink('github', user.html_url, 'GitHub Profile');
        socialLinks.appendChild(githubLink);

        // Twitter link
        if (user.twitter_username) {
            const twitterLink = this.createSocialLink('twitter', 
                `https://twitter.com/${user.twitter_username}`, 
                'Twitter Profile'
            );
            socialLinks.appendChild(twitterLink);
        }

        // Blog link
        if (user.blog) {
            const blogUrl = user.blog.startsWith('http') ? user.blog : `https://${user.blog}`;
            const blogLink = this.createSocialLink('globe', blogUrl, 'Website');
            socialLinks.appendChild(blogLink);
        }
    }

    createSocialLink(icon, url, title) {
        const link = document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.title = title;
        link.className = 'social-link';
        link.innerHTML = `<i class="fas fa-${icon}"></i>`;
        return link;
    }

    displayRepositories(repos) {
        const container = document.getElementById('reposContainer');
        container.innerHTML = '';

        if (repos.length === 0) {
            container.innerHTML = this.createEmptyState();
            return;
        }

        // Sort repositories by stars and recent activity
        const sortedRepos = this.sortRepositories(repos);
        const featuredRepos = sortedRepos.slice(0, 9);

        featuredRepos.forEach((repo, index) => {
            const repoCard = this.createRepositoryCard(repo, index);
            container.appendChild(repoCard);
        });

        // Add "View All" button if there are more repos
        if (repos.length > 9) {
            const viewAllButton = this.createViewAllButton(repos.length, this.currentUser.login);
            container.appendChild(viewAllButton);
        }
    }

    sortRepositories(repos) {
        return repos.sort((a, b) => {
            // First sort by stars (descending)
            if (b.stargazers_count !== a.stargazers_count) {
                return b.stargazers_count - a.stargazers_count;
            }
            
            // Then by recent activity (descending)
            return new Date(b.updated_at) - new Date(a.updated_at);
        });
    }

    createRepositoryCard(repo, index) {
        const card = document.createElement('div');
        card.className = 'repo-card slide-in';
        card.style.animationDelay = `${index * 0.1}s`;

        card.innerHTML = `
            <div class="repo-header">
                <h4 class="repo-name">
                    <i class="fas fa-${repo.fork ? 'code-branch' : 'book'}"></i>
                    ${repo.name}
                </h4>
                ${repo.fork ? '<i class="fas fa-code-branch text-gray-400" title="Forked repository"></i>' : ''}
            </div>
            
            <p class="repo-description">
                ${repo.description || 'No description provided'}
            </p>
            
            <div class="repo-footer">
                <div class="repo-stats">
                    ${repo.language ? `
                        <span class="repo-stat">
                            <span class="language-dot" style="background-color: ${this.getLanguageColor(repo.language)}"></span>
                            ${repo.language}
                        </span>
                    ` : ''}
                    
                    ${repo.stargazers_count > 0 ? `
                        <span class="repo-stat">
                            <i class="fas fa-star text-yellow-400"></i>
                            ${this.formatNumber(repo.stargazers_count)}
                        </span>
                    ` : ''}
                    
                    ${repo.forks_count > 0 ? `
                        <span class="repo-stat">
                            <i class="fas fa-code-branch text-blue-400"></i>
                            ${this.formatNumber(repo.forks_count)}
                        </span>
                    ` : ''}
                    
                    <span class="repo-stat">
                        <i class="fas fa-clock"></i>
                        ${this.formatDate(repo.updated_at)}
                    </span>
                </div>
                
                <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="repo-link">
                    <i class="fas fa-external-link-alt"></i>
                </a>
            </div>
        `;

        // Add click handler for the entire card
        card.addEventListener('click', (e) => {
            if (e.target.tagName !== 'A') {
                window.open(repo.html_url, '_blank');
            }
        });

        return card;
    }

    createEmptyState() {
        return `
            <div class="col-span-full text-center py-12">
                <div class="text-6xl mb-4 text-gray-400">
                    <i class="fas fa-folder-open"></i>
                </div>
                <h3 class="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
                    No Public Repositories
                </h3>
                <p class="text-gray-500 dark:text-gray-500">
                    This user hasn't created any public repositories yet.
                </p>
            </div>
        `;
    }

    createViewAllButton(totalRepos, username) {
        const button = document.createElement('div');
        button.className = 'col-span-full text-center mt-8';
        button.innerHTML = `
            <a href="https://github.com/${username}?tab=repositories" 
               target="_blank" 
               rel="noopener noreferrer"
               class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                <i class="fas fa-code mr-2"></i>
                View All ${totalRepos} Repositories
                <i class="fas fa-external-link-alt ml-2 text-sm"></i>
            </a>
        `;
        return button;
    }

    // Utility Functions
    formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = now - date;
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) {
            return 'Today';
        } else if (diffDays === 1) {
            return 'Yesterday';
        } else if (diffDays < 7) {
            return `${diffDays} days ago`;
        } else if (diffDays < 30) {
            return `${Math.floor(diffDays / 7)} weeks ago`;
        } else if (diffDays < 365) {
            return `${Math.floor(diffDays / 30)} months ago`;
        } else {
            return `${Math.floor(diffDays / 365)} years ago`;
        }
    }

    getLanguageColor(language) {
        const colors = {
            'JavaScript': '#f1e05a',
            'Python': '#3572A5',
            'Java': '#b07219',
            'TypeScript': '#3178c6',
            'C++': '#f34b7d',
            'C#': '#239120',
            'Ruby': '#701516',
            'PHP': '#4F5D95',
            'CSS': '#563d7c',
            'HTML': '#e34c26',
            'Go': '#00ADD8',
            'Swift': '#ffac45',
            'Kotlin': '#F18E33',
            'Rust': '#dea584',
            'Vue': '#4FC08D',
            'React': '#61DAFB',
            'Angular': '#DD0031',
            'Svelte': '#ff3e00',
            'Dart': '#0175C2',
            'Shell': '#89e051',
            'PowerShell': '#012456',
            'Dockerfile': '#384d54',
            'YAML': '#cb171e',
            'JSON': '#292929',
            'Markdown': '#083fa1',
            'SQL': '#e38c00',
            'R': '#198CE7',
            'Scala': '#c22d40',
            'Lua': '#000080',
            'Perl': '#0298c3',
            'Haskell': '#5e5086',
            'Clojure': '#db5855',
            'Elixir': '#6e4a7e',
            'Erlang': '#B83998',
            'F#': '#b845fc',
            'OCaml': '#3be133',
            'Reason': '#ff5847',
            'Elm': '#60B5CC',
            'Crystal': '#000100',
            'Nim': '#37775b',
            'Zig': '#ec915c'
        };
        return colors[language] || '#6366f1';
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new GitHubProfileExplorer();
});

// Handle scroll effects
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(255, 255, 255, 0.9)';
        nav.style.backdropFilter = 'blur(20px)';
    } else {
        nav.style.background = 'rgba(255, 255, 255, 0.8)';
        nav.style.backdropFilter = 'blur(20px)';
    }
});