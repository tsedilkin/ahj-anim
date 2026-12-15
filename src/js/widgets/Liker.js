import heartUrl from '../../img/heart.png';

/**
 * Виджет лайка с анимированными сердечками.
 * Высота исчезновения: 200px, отклонение ±50px, 500ms, ease-out.
 */
export default class Liker {
  constructor(container) {
    if (!(container instanceof HTMLElement)) {
      throw new Error('Нужен HTML-элемент контейнера');
    }
    this.container = container;
    this.trajectories = [
      // 0 центр, 25 влево, 50 центр, 75 вправо, 100 центр
      ['0px', '-50px', '0px', '50px', '0px'],
      // 0 центр, 25 центр, 50 вправо, 75 влево, 100 центр
      ['0px', '0px', '50px', '-50px', '0px'],
      // 0 центр, 25 центр, 50 влево, 75 вправо, 100 центр
      ['0px', '0px', '-50px', '50px', '0px'],
      // 0 центр, 25 вправо, 50 центр, 75 влево, 100 центр
      ['0px', '50px', '0px', '-50px', '0px'],
    ];
  }

  init() {
    this.container.classList.add('liker');
    this.container.innerHTML = `
      <div class="liker__stage"></div>
      <button type="button" class="liker__btn">Лайк</button>
    `;

    this.stage = this.container.querySelector('.liker__stage');
    this.button = this.container.querySelector('.liker__btn');
    this.button.addEventListener('click', () => this.like());
  }

  like() {
    const heart = document.createElement('img');
    heart.className = 'liker__heart';
    heart.src = heartUrl;
    heart.alt = '';

    const path = this.trajectories[Math.floor(Math.random() * this.trajectories.length)];
    heart.style.setProperty('--x0', path[0]);
    heart.style.setProperty('--x25', path[1]);
    heart.style.setProperty('--x50', path[2]);
    heart.style.setProperty('--x75', path[3]);
    heart.style.setProperty('--x100', path[4]);

    const onEnd = () => {
      heart.removeEventListener('animationend', onEnd);
      heart.remove();
    };

    heart.addEventListener('animationend', onEnd);
    this.stage.appendChild(heart);
  }
}
