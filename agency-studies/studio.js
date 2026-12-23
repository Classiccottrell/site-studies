export function evaluateFare(policy, extra, terms, limit) {
  if (!['bounded', 'ask'].includes(policy) || !['refundable', 'final'].includes(terms) ||
      (policy === 'bounded' && ![10, 25, 50].includes(limit)) || !Number.isInteger(extra) || extra < 0 || extra > 60) {
    return { outcome: 'Check the inputs', reason: 'Choose a valid instruction, spending limit, ticket type and fare.' };
  }

  if (policy === 'ask') {
    return { outcome: 'Approval needed', reason: 'You asked to approve every replacement before it is booked.' };
  }

  const reasons = [];
  if (extra > limit) reasons.push(`C$${extra} exceeds your C$${limit} limit.`);
  if (terms === 'final') reasons.push('This ticket is final sale. Your instruction covers refundable fares.');
  if (reasons.length) return { outcome: 'Approval needed', reason: reasons.join(' ') };

  return { outcome: 'Booked', reason: `The ticket is refundable and the C$${extra} difference falls within your C$${limit} limit.` };
}

function startStudy() {
  const form = document.querySelector('#study-form');
  const { extra, policy, terms, limit } = form.elements;
  const get = id => document.getElementById(id);
  const result = get('result');
  const receipt = get('audit');
  const review = get('review');
  let pending = null;

  function resetDecision() {
    pending = null;
    limit.disabled = policy.value !== 'bounded';
    get('limit-pick').hidden = limit.disabled;
    review.hidden = true;
    receipt.hidden = true;
    result.textContent = 'Ready to run';
    get('reason').textContent = 'Run the decision to see what the assistant does with this offer.';
    get('cost').textContent = `C$${extra.value}`;
    extra.setAttribute('aria-valuetext', `${extra.value} Canadian dollars extra`);
  }

  function reviewOffer(approved) {
    if (!pending) return;
    if (pending.policy !== policy.value || pending.extra !== extra.valueAsNumber || pending.terms !== terms.value || pending.limit !== Number(limit.value)) {
      resetDecision();
      return;
    }

    result.textContent = approved ? 'Booked' : 'Declined';
    get('reason').textContent = approved
      ? `You approved this C$${pending.extra} change once. Your standing instruction still applies to the next offer.`
      : 'You declined the replacement and the seat was released.';
    get('audit-owner').textContent = 'You';
    pending = null;
    review.hidden = true;
    result.focus({ preventScroll: true });
  }

  form.addEventListener('input', resetDecision);
  form.addEventListener('reset', () => queueMicrotask(resetDecision));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const offer = { policy: policy.value, extra: extra.valueAsNumber, terms: terms.value, limit: Number(limit.value) };
    const decision = evaluateFare(offer.policy, offer.extra, offer.terms, offer.limit);
    pending = decision.outcome === 'Approval needed' ? offer : null;
    review.hidden = !pending;
    receipt.hidden = decision.outcome === 'Check the inputs';
    result.textContent = decision.outcome;
    get('reason').textContent = decision.reason;
    get('audit-policy').textContent = offer.policy === 'ask' ? 'Always ask' : `Refundable, up to C$${offer.limit} extra`;
    get('audit-fare').textContent = `C$${offer.extra}`;
    get('audit-terms').textContent = offer.terms === 'final' ? 'Final sale' : 'Refundable';
    get('audit-owner').textContent = pending ? 'Awaiting you' : 'Assistant';
    result.focus();
  });

  get('approve').addEventListener('click', () => reviewOffer(true));
  get('decline').addEventListener('click', () => reviewOffer(false));
  resetDecision();
  get('console').hidden = false;
}

if (typeof document !== 'undefined') startStudy();
