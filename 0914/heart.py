import pygame
import pygame.gfxdraw
import numpy as np
from colorsys import hsv_to_rgb
import math
from dataclasses import dataclass
from typing import Tuple, List
from enum import Enum

class ParticleType(Enum):
    PERSISTENT = "persistent"
    GLITTER = "glitter"
    SPARKLE = "sparkle"

@dataclass
class HeartConfig:
    """Configuration for heart animation parameters"""
    width: int = 1000
    height: int = 1000
    size_steps: int = 120
    persistent_particles_per_layer: int = 800
    glitter_particles_per_layer: int = 600
    sparkle_particles: int = 100
    layers: int = 4
    bloom_frames: int = 50
    shrink_frames: int = 35
    background_color: Tuple[int, int, int] = (5, 5, 15)
    heart_hue: float = 0.95  # Pink/magenta
    sparkle_hue: float = 0.15  # Gold/yellow

class HeartMath:
    """Mathematical functions for heart shape and animations"""
    
    @staticmethod
    def heart_equation(t: float, scale_x: float, scale_y: float, 
                      a: float, b: float, c: float, d: float) -> Tuple[float, float]:
        """Calculate heart coordinates using parametric equations"""
        x = 16 * np.sin(t) ** 3 * scale_x
        y = (a * np.cos(t) + b * np.cos(2*t) + 
             c * np.cos(3*t) + d * np.cos(4*t)) * scale_y
        return x, y
    
    @staticmethod
    def smooth_pulse(frame: int, period: int) -> float:
        """Create smooth pulsing animation"""
        return 0.5 * (1 + np.sin(2 * np.pi * frame / period))
    
    @staticmethod
    def breathing_scale(frame: int, base_scale: float = 1.0, amplitude: float = 0.3) -> float:
        """Create breathing effect scaling"""
        return base_scale + amplitude * np.sin(frame * 0.02)

class Particle:
    """Base particle class"""
    
    def __init__(self, t: float, size: int, color: Tuple[int, int, int, int], 
                 offset_scale: float = 0.0):
        self.t = t
        self.size = size
        self.color = color
        self.offset_scale = offset_scale
        self.birth_frame = 0
    
    def get_position(self, animation_index: int, heart_params: dict, 
                    center_x: int, center_y: int) -> Tuple[int, int]:
        """Get particle position based on animation parameters"""
        x, y = HeartMath.heart_equation(
            self.t,
            heart_params['scale_x'][animation_index] + self.offset_scale,
            heart_params['scale_y'][animation_index] + self.offset_scale,
            heart_params['a'][animation_index],
            heart_params['b'][animation_index],
            heart_params['c'][animation_index],
            heart_params['d'][animation_index]
        )
        return int(x + center_x), int(-y + center_y)
    
    def draw(self, screen: pygame.Surface, animation_index: int, 
             heart_params: dict, center_x: int, center_y: int, frame: int):
        """Draw the particle"""
        x, y = self.get_position(animation_index, heart_params, center_x, center_y)
        self._draw_at_position(screen, x, y, frame)
    
    def _draw_at_position(self, screen: pygame.Surface, x: int, y: int, frame: int):
        """Override this method in subclasses"""
        pygame.gfxdraw.filled_circle(screen, x, y, self.size, self.color)

class PersistentParticle(Particle):
    """Particle that maintains consistent visibility"""
    
    def _draw_at_position(self, screen: pygame.Surface, x: int, y: int, frame: int):
        # Add subtle glow effect
        for i in range(3):
            alpha = max(0, self.color[3] - i * 60)
            glow_color = (*self.color[:3], alpha)
            pygame.gfxdraw.filled_circle(screen, x, y, self.size + i, glow_color)

class GlitterParticle(Particle):
    """Particle with twinkling effect"""
    
    def __init__(self, t: float, size: int, color: Tuple[int, int, int], 
                 offset_x: float, offset_y: float, offset_scale: float, 
                 phase: float, twinkle_speed: float = 1.0):
        super().__init__(t, size, (*color, 255), offset_scale)
        self.offset_x = offset_x
        self.offset_y = offset_y
        self.phase = phase
        self.twinkle_speed = twinkle_speed
    
    def get_position(self, animation_index: int, heart_params: dict, 
                    center_x: int, center_y: int) -> Tuple[int, int]:
        x, y = HeartMath.heart_equation(
            self.t,
            heart_params['scale_x'][animation_index] + self.offset_scale,
            heart_params['scale_y'][animation_index] + self.offset_scale,
            heart_params['a'][animation_index],
            heart_params['b'][animation_index],
            heart_params['c'][animation_index],
            heart_params['d'][animation_index]
        )
        x += self.offset_x
        y += self.offset_y
        return int(x + center_x), int(-y + center_y)
    
    def _draw_at_position(self, screen: pygame.Surface, x: int, y: int, frame: int):
        # Calculate twinkling alpha
        alpha = int(128 * np.cos(self.phase + frame * 0.1 * self.twinkle_speed) + 127)
        twinkle_color = (*self.color[:3], alpha)
        
        # Draw with glow effect
        for i in range(2):
            glow_alpha = max(0, alpha - i * 100)
            glow_color = (*self.color[:3], glow_alpha)
            pygame.gfxdraw.filled_circle(screen, x, y, self.size + i, glow_color)

class SparkleParticle(Particle):
    """Particle that creates sparkle effects around the heart"""
    
    def __init__(self, center_x: int, center_y: int, config: HeartConfig):
        # Generate random position around heart
        angle = np.random.uniform(0, 2 * np.pi)
        distance = np.random.uniform(80, 200)
        
        x = center_x + distance * np.cos(angle)
        y = center_y + distance * np.sin(angle)
        
        self.x = x
        self.y = y
        self.life = np.random.randint(60, 120)
        self.max_life = self.life
        self.velocity_x = np.random.uniform(-1, 1)
        self.velocity_y = np.random.uniform(-2, 0)
        
        # Sparkle color (golden)
        red, green, blue = hsv_to_rgb(config.sparkle_hue, 
                                     np.random.uniform(0.7, 1.0), 
                                     np.random.uniform(0.8, 1.0))
        super().__init__(0, np.random.randint(1, 3), 
                        (int(red * 255), int(green * 255), int(blue * 255), 255))
    
    def update(self):
        """Update sparkle position and life"""
        self.x += self.velocity_x
        self.y += self.velocity_y
        self.velocity_y += 0.1  # Gravity
        self.life -= 1
        return self.life > 0
    
    def draw(self, screen: pygame.Surface, animation_index: int, 
             heart_params: dict, center_x: int, center_y: int, frame: int):
        if self.life <= 0:
            return
        
        # Fade out as life decreases
        alpha = int(255 * (self.life / self.max_life))
        sparkle_color = (*self.color[:3], alpha)
        
        # Draw cross-shaped sparkle
        size = max(1, int(self.size * (self.life / self.max_life)))
        x, y = int(self.x), int(self.y)
        
        # Horizontal line
        for i in range(-size, size + 1):
            if 0 <= x + i < screen.get_width():
                pygame.gfxdraw.pixel(screen, x + i, y, sparkle_color)
        
        # Vertical line
        for i in range(-size, size + 1):
            if 0 <= y + i < screen.get_height():
                pygame.gfxdraw.pixel(screen, x, y + i, sparkle_color)

class HeartAnimation:
    """Main heart animation class"""
    
    def __init__(self, config: HeartConfig = None):
        self.config = config or HeartConfig()
        pygame.init()
        
        self.screen = pygame.display.set_mode((self.config.width, self.config.height))
        pygame.display.set_caption("Enhanced Heart Beat Animation")
        self.clock = pygame.time.Clock()
        
        self.center_x = self.config.width // 2
        self.center_y = self.config.height // 2
        
        # Initialize heart parameters
        self.heart_params = self._initialize_heart_params()
        
        # Create particles
        self.persistent_particles = self._create_persistent_particles()
        self.glitter_particles = self._create_glitter_particles()
        self.sparkle_particles = []
        
        # Animation parameters
        self.animation_indices = self._create_animation_sequence()
        self.frame = 0
        
    def _initialize_heart_params(self) -> dict:
        """Initialize heart shape parameters for animation"""
        steps = self.config.size_steps
        return {
            'a': np.linspace(13, 13, steps),
            'b': np.linspace(-5, -3.0, steps),
            'c': np.linspace(-2, -2.6, steps),
            'd': np.linspace(-1, -0.1, steps),
            'scale_x': np.linspace(1, 1.25, steps) * 12,
            'scale_y': np.linspace(1, 1.4, steps) * 12
        }
    
    def _create_persistent_particles(self) -> List[PersistentParticle]:
        """Create persistent heart particles"""
        particles = []
        
        for layer in range(self.config.layers):
            layer_offset = layer * 0.5
            particle_count = self.config.persistent_particles_per_layer
            
            # Create particles along heart curve
            t_values = np.concatenate([
                np.linspace(0.2, np.pi - 0.2, particle_count // 2),
                np.linspace(np.pi + 0.2, 2 * np.pi - 0.2, particle_count // 2)
            ])
            
            for t in t_values:
                offset_scale = -np.random.exponential(1.5) - layer_offset
                size = np.random.randint(1, 4)
                
                # Vary color intensity by layer
                saturation = np.random.uniform(0.3, 0.8) - layer * 0.1
                brightness = np.random.uniform(0.8, 1.0) - layer * 0.1
                
                red, green, blue = hsv_to_rgb(self.config.heart_hue, 
                                             max(0.1, saturation), 
                                             max(0.3, brightness))
                alpha = np.random.randint(100, 255)
                color = (int(red * 255), int(green * 255), int(blue * 255), alpha)
                
                particle = PersistentParticle(t, size, color, offset_scale)
                particles.append(particle)
        
        return particles
    
    def _create_glitter_particles(self) -> List[GlitterParticle]:
        """Create glittering particles"""
        particles = []
        
        for layer in range(self.config.layers):
            layer_offset = layer * 0.3
            particle_count = self.config.glitter_particles_per_layer
            
            t_values = np.concatenate([
                np.linspace(0.25, np.pi - 0.25, particle_count // 2),
                np.linspace(np.pi + 0.25, 2 * np.pi - 0.25, particle_count // 2)
            ])
            
            for t in t_values:
                offset_x = np.random.normal(0, 3)
                offset_y = np.random.normal(0, 3)
                offset_scale = np.random.normal(-2, 1.2) - layer_offset
                size = np.random.randint(1, 3)
                
                # Brighter colors for glitter
                saturation = np.random.uniform(0.6, 1.0)
                brightness = np.random.uniform(0.9, 1.0)
                
                red, green, blue = hsv_to_rgb(self.config.heart_hue, 
                                             saturation, brightness)
                color = (int(red * 255), int(green * 255), int(blue * 255))
                
                phase = np.random.uniform(0, 2 * np.pi)
                twinkle_speed = np.random.uniform(0.5, 2.0)
                
                particle = GlitterParticle(t, size, color, offset_x, offset_y, 
                                         offset_scale, phase, twinkle_speed)
                particles.append(particle)
        
        return particles
    
    def _create_animation_sequence(self) -> np.ndarray:
        """Create animation sequence indices"""
        bloom = np.linspace(0, self.config.size_steps - 1, self.config.bloom_frames)
        shrink = np.linspace(self.config.size_steps - 1, 0, self.config.shrink_frames)
        sequence = np.concatenate([bloom, shrink])
        return sequence.astype(np.uint8)
    
    def _add_sparkles(self):
        """Add sparkle effects periodically"""
        if self.frame % 10 == 0 and len(self.sparkle_particles) < self.config.sparkle_particles:
            for _ in range(np.random.randint(1, 4)):
                sparkle = SparkleParticle(self.center_x, self.center_y, self.config)
                self.sparkle_particles.append(sparkle)
    
    def _update_sparkles(self):
        """Update sparkle particles"""
        self.sparkle_particles = [s for s in self.sparkle_particles if s.update()]
    
    def _draw_background_glow(self):
        """Draw subtle background glow effect"""
        glow_radius = int(100 * HeartMath.breathing_scale(self.frame, 1.0, 0.2))
        
        for i in range(20, glow_radius, 10):
            alpha = max(0, int(30 * (1 - i / glow_radius)))
            glow_color = (50, 20, 40, alpha)
            
            # Create glow surface
            glow_surface = pygame.Surface((i * 2, i * 2), pygame.SRCALPHA)
            pygame.gfxdraw.filled_circle(glow_surface, i, i, i, glow_color)
            
            # Blit to screen
            self.screen.blit(glow_surface, 
                           (self.center_x - i, self.center_y - i), 
                           special_flags=pygame.BLEND_ALPHA_SDL2)
    
    def update(self):
        """Update animation state"""
        self._add_sparkles()
        self._update_sparkles()
        self.frame += 1
    
    def draw(self):
        """Draw the complete animation"""
        # Clear screen
        self.screen.fill(self.config.background_color)
        
        # Draw background glow
        self._draw_background_glow()
        
        # Get current animation index
        current_index = self.animation_indices[self.frame % len(self.animation_indices)]
        
        # Draw persistent particles
        for particle in self.persistent_particles:
            particle.draw(self.screen, current_index, self.heart_params, 
                         self.center_x, self.center_y, self.frame)
        
        # Draw glitter particles (with inverted animation for layering effect)
        inverted_index = self.config.size_steps - 1 - current_index
        for particle in self.glitter_particles:
            particle.draw(self.screen, inverted_index, self.heart_params, 
                         self.center_x, self.center_y, self.frame)
        
        # Draw sparkles
        for sparkle in self.sparkle_particles:
            sparkle.draw(self.screen, current_index, self.heart_params, 
                        self.center_x, self.center_y, self.frame)
        
        pygame.display.flip()
    
    def run(self):
        """Main animation loop"""
        running = True
        
        while running:
            for event in pygame.event.get():
                if event.type == pygame.QUIT:
                    running = False
                elif event.type == pygame.KEYDOWN:
                    if event.key == pygame.K_ESCAPE:
                        running = False
            
            self.update()
            self.draw()
            self.clock.tick(60)  # 60 FPS
        
        pygame.quit()

def main():
    """Main function to run the heart animation"""
    # Create custom configuration if desired
    config = HeartConfig(
        width=1200,
        height=1200,
        persistent_particles_per_layer=1000,
        glitter_particles_per_layer=800,
        layers=5,
        background_color=(8, 8, 20)
    )
    
    animation = HeartAnimation(config)
    animation.run()

if __name__ == "__main__":
    main()