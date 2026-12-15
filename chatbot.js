// 칩 데이터 질문과 비교를 CRT 스타일의 접근 가능한 채팅 패널로 제공한다.
import { answerChipQuestion, chatCopy } from './chatbot-data.js';
import './chatbot.css';

const element = (tag, text, className) => {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
};

export function mountChipChat({ chips, getLanguage, getSelected, onCompare }) {
  const copy = () => chatCopy[getLanguage()] || chatCopy.en;
  const toggle = element('button', '', 'silicon-chat-toggle');
  toggle.type = 'button';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'siliconChat');
  const panel = element('section', '', 'silicon-chat');
  panel.id = 'siliconChat';
  panel.hidden = true;
  panel.setAttribute('aria-labelledby', 'siliconChatTitle');
  const header = element('header', '', 'silicon-chat-header');
  const heading = element('div');
  const title = element('strong');
  title.id = 'siliconChatTitle';
  const subtitle = element('small');
  heading.append(title, subtitle);
  const reset = element('button');
  reset.type = 'button';
  const close = element('button', '×', 'silicon-chat-close');
  close.type = 'button';
  header.append(heading, reset, close);
  const messages = element('div', '', 'silicon-chat-messages');
  messages.setAttribute('role', 'log');
  messages.setAttribute('aria-live', 'polite');
  messages.setAttribute('aria-relevant', 'additions');
  messages.tabIndex = 0;
  const suggestions = element('div', '', 'silicon-chat-suggestions');
  const form = element('form', '', 'silicon-chat-form');
  const label = element('label', '', 'sr-only');
  label.htmlFor = 'siliconChatInput';
  const input = element('input');
  input.id = 'siliconChatInput';
  input.type = 'text';
  input.maxLength = 300;
  input.autocomplete = 'off';
  const send = element('button');
  send.type = 'submit';
  send.disabled = true;
  form.append(label, input, send);
  panel.append(header, messages, suggestions, form);
  document.body.append(panel, toggle);
  let context = [];
  let history = [];

  function bubble(text, user = false) {
    const item = element('div', '', `silicon-chat-bubble${user ? ' is-user' : ''}`);
    item.append(element('small', user ? copy().you : copy().assistant), element('p', text));
    messages.append(item);
    return item;
  }
  function renderAnswer(answer) {
    const item = bubble(answer.text);
    for (const chip of answer.chips) {
      const card = element('article', '', 'silicon-chat-result');
      card.append(element('h3', chip.name), element('small', `${copy().year} / ${chip.year}`));
      const specs = element('dl');
      chip.blocks.forEach(([, value], index) => {
        if (answer.modules?.length && !answer.modules.includes(index)) return;
        specs.append(element('dt', copy().modules[index]), element('dd', value));
      });
      card.append(specs);
      if (chip.sourceUrl) {
        const link = element('a', `${copy().source} ↗`);
        link.href = chip.sourceUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        card.append(link);
      } else card.append(element('small', copy().noSource));
      item.append(card);
    }
    if (answer.chips.length === 2) {
      const compare = element('button', copy().view, 'silicon-chat-compare');
      compare.type = 'button';
      compare.onclick = () => { onCompare(answer.chips.map(chip => chip.name)); setOpen(false); };
      item.append(compare);
    }
  }
  function ask(value) {
    const question = value.trim().slice(0, 300);
    if (!question) return;
    const previous = [...context];
    const answer = answerChipQuestion(question, chips, { language: getLanguage(), previous, selected: getSelected() });
    context = answer.context;
    history.push({ question, previous, selected: [...getSelected()] });
    bubble(question, true);
    renderAnswer(answer);
    input.value = '';
    send.disabled = true;
    messages.scrollTop = messages.scrollHeight;
    input.focus();
  }
  function setOpen(open) {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    (open ? input : toggle).focus();
  }
  function refresh() {
    const text = copy();
    panel.lang = getLanguage();
    toggle.textContent = `◇ ${text.open}`;
    title.textContent = text.title;
    subtitle.textContent = text.subtitle;
    reset.textContent = text.reset;
    close.setAttribute('aria-label', text.close);
    input.placeholder = text.input;
    label.textContent = text.input;
    send.textContent = text.send;
    messages.setAttribute('aria-label', text.title);
    messages.replaceChildren();
    bubble(text.intro);
    for (const entry of history) {
      bubble(entry.question, true);
      renderAnswer(answerChipQuestion(entry.question, chips, { language: getLanguage(), previous: entry.previous, selected: entry.selected }));
    }
    suggestions.replaceChildren(...text.examples.map(question => {
      const button = element('button', question);
      button.type = 'button';
      button.onclick = () => ask(question);
      return button;
    }));
  }
  toggle.onclick = () => setOpen(panel.hidden);
  close.onclick = () => setOpen(false);
  panel.addEventListener('keydown', event => { if (event.key === 'Escape') { event.stopPropagation(); setOpen(false); } });
  reset.onclick = () => { context = []; history = []; input.value = ''; send.disabled = true; refresh(); input.focus(); };
  input.addEventListener('input', () => { send.disabled = !input.value.trim(); });
  form.addEventListener('submit', event => { event.preventDefault(); ask(input.value); });
  refresh();
  return { refresh };
}
