"""Render isolated blooms using Halil Çolak's unchanged original peony geometry.

Only the scene composition and diagnostic HUD are overridden. The website
rotates these transparent renders in CSS; the supplied source is a still renderer.
"""
import os
os.environ['SDL_VIDEODRIVER'] = 'dummy'
os.environ['SDL_AUDIODRIVER'] = 'dummy'
os.environ['PYGAME_HIDE_SUPPORT_PROMPT'] = '1'
from pathlib import Path
import numpy as np
import pygame
from PIL import Image
import luminous_peonies as art

ROOT = Path(__file__).resolve().parent

art.WIDTH = 800
art.CHAR_SIZE = 4.8
art.FRAME_WIDTH = 610.0
art.Painter._draw_hud = lambda *args: None

def isolated(self):
    self.image = np.zeros((self.width * self.height, 3), np.float32)
    self.kind = np.zeros(self.width * self.height, np.uint8)
    self._flower(self.flowers[chosen])
    return self.image.reshape(self.height, self.width, 3), self.kind.reshape(self.height, self.width)

art.Scene.render = isolated
pygame.init()
pygame.display.set_mode((1, 1), pygame.HIDDEN)
for chosen in range(3):
    flower = art.FLOWERS[chosen]
    art.CAMERA_CENTER = tuple(np.array(flower[0]) + np.array(flower[4]))
    painter = art.Painter(800, 800)
    surface = painter.draw()
    rgb = pygame.surfarray.array3d(surface).transpose(1, 0, 2).astype(np.float32) / 255
    alpha = rgb.max(axis=2)
    # Unpremultiply the black-background glow for use on any page background.
    straight = rgb / np.maximum(alpha[..., None], 1 / 255)
    rgba = np.dstack([straight, alpha])
    Image.fromarray((np.clip(rgba, 0, 1) * 255).astype(np.uint8)).save(ROOT / f'peony-{chosen + 1}.webp', quality=94, method=6)
    print(f'Peony {chosen + 1} rendered', flush=True)
pygame.quit()
