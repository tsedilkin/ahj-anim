import Collapse from './widgets/Collapse';
import CallbackChat from './widgets/CallbackChat';
import Liker from './widgets/Liker';

const collapse = new Collapse(document.getElementById('collapse-root'), {
  buttonText: 'Collapse',
});
collapse.init();

const liker = new Liker(document.getElementById('liker-root'));
liker.init();

const callback = new CallbackChat(document.getElementById('callback-root'));
callback.init();
