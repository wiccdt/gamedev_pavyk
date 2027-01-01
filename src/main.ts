import './style.css';
import { createGame } from './game/config';
import bridge from '@vkontakte/vk-bridge';

void bridge
  .send('VKWebAppInit')
  .catch(() => {
    // Direct GitHub Pages opening is outside VK and has no VK Bridge.
  });

createGame('game');
