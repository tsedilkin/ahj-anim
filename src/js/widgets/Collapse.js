/**
 * Виджет сворачиваемого контейнера.
 */
export default class Collapse {
  constructor(container, options = {}) {
    if (!(container instanceof HTMLElement)) {
      throw new Error('Нужен HTML-элемент контейнера');
    }

    this.container = container;
    this.buttonText = options.buttonText || 'Свернуть';
    this.content =
      options.content ||
      'Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident.';
    this.isOpen = false;
  }

  init() {
    this.container.classList.add('collapse');
    this.container.innerHTML = `
      <button type="button" class="collapse__btn">${this.buttonText}</button>
      <div class="collapse__panel">
        <div class="collapse__inner">
          <p class="collapse__text">${this.content}</p>
        </div>
      </div>
    `;

    this.button = this.container.querySelector('.collapse__btn');
    this.panel = this.container.querySelector('.collapse__panel');

    this.button.addEventListener('click', () => this.toggle());
  }

  toggle() {
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }

  open() {
    this.isOpen = true;
    this.panel.style.height = `${this.panel.scrollHeight}px`;
    this.panel.classList.add('collapse__panel--open');

    const onEnd = (event) => {
      if (event.propertyName !== 'height') {
        return;
      }
      this.panel.style.height = 'auto';
      this.panel.removeEventListener('transitionend', onEnd);
    };

    this.panel.addEventListener('transitionend', onEnd);
  }

  close() {
    this.isOpen = false;
    this.panel.style.height = `${this.panel.scrollHeight}px`;
    // force reflow
    this.panel.offsetHeight;
    this.panel.style.height = '0px';
    this.panel.classList.remove('collapse__panel--open');
  }
}
