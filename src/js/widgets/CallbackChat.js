/**
 * Виджет обратной связи с анимацией появления формы.
 * Длительность: 100ms, функция: linear.
 */
export default class CallbackChat {
  constructor(container) {
    if (!(container instanceof HTMLElement)) {
      throw new Error('Нужен HTML-элемент контейнера');
    }
    this.container = container;
    this.isOpen = false;
  }

  init() {
    this.container.classList.add('callback');
    this.container.innerHTML = `
      <div class="callback__form-wrap" aria-hidden="true">
        <form class="callback__form">
          <button type="button" class="callback__close" aria-label="Закрыть">×</button>
          <h3 class="callback__title">Напишите нам</h3>
          <textarea class="callback__textarea" placeholder="Ваше сообщение" rows="5"></textarea>
          <button type="submit" class="callback__submit">Отправить</button>
        </form>
      </div>
      <button type="button" class="callback__fab" aria-label="Открыть чат"></button>
    `;

    this.fab = this.container.querySelector('.callback__fab');
    this.formWrap = this.container.querySelector('.callback__form-wrap');
    this.closeBtn = this.container.querySelector('.callback__close');
    this.form = this.container.querySelector('.callback__form');

    this.fab.addEventListener('click', () => this.open());
    this.closeBtn.addEventListener('click', () => this.close());
    this.form.addEventListener('submit', (event) => {
      event.preventDefault();
      this.close();
    });
  }

  open() {
    if (this.isOpen) {
      return;
    }
    this.isOpen = true;
    this.fab.classList.add('callback__fab--hidden');
    this.formWrap.classList.add('callback__form-wrap--open');
    this.formWrap.setAttribute('aria-hidden', 'false');
  }

  close() {
    if (!this.isOpen) {
      return;
    }
    this.isOpen = false;
    this.formWrap.classList.remove('callback__form-wrap--open');
    this.formWrap.setAttribute('aria-hidden', 'true');
    this.fab.classList.remove('callback__fab--hidden');
  }
}
