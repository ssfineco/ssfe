import React from 'react';
import LegalPage from '../LegalPage';

export default function Refund(){
  return (
    <LegalPage
      title="Refund &amp; Cancellation Policy"
      subtitle="How refunds and cancellations are handled for SSFE membership subscriptions and event registration fees."
      effective="11 April 2026"
      lastUpdated="11 April 2026"
    >
      <p>
        This policy explains the terms under which the Society for Sustainable Finance &amp;
        Economics (<strong>"SSFE"</strong>) processes refunds and cancellations for fees paid to it,
        whether for membership or for participation in our conferences, workshops and training
        programmes. By completing a payment to SSFE you confirm that you have read and accepted
        this policy.
      </p>

      <div className="callout">
        <strong>In short</strong>
        Membership fees are non-refundable. Event registration fees follow a tiered schedule:
        full refund if you cancel well before the event, partial refund as the event approaches,
        and no refund after the published cut-off. If SSFE cancels an event, you receive a full
        refund.
      </div>

      <h2>1. Membership fees</h2>
      <p>
        Membership of SSFE is an annual subscription that entitles you to benefits described on
        the <a href="/#membership">Membership page</a>. Fees once paid towards membership are
        <strong> non-refundable</strong>, save in exceptional circumstances (such as a duplicate
        payment, a demonstrable billing error, or a denial of application by the governing council
        after payment has been collected).
      </p>
      <p>
        If your membership application is declined by SSFE after a fee has been collected, the
        entire fee will be refunded within the timelines set out in Section 5.
      </p>
      <p>
        If you voluntarily resign your membership, no pro-rated refund is payable.
      </p>

      <h2>2. Conference and event registration fees</h2>
      <p>
        Event registration fees — for conferences, workshops, training programmes, certification
        courses and similar activities — are governed by the specific terms published for that
        event. In the absence of event-specific terms, the following default schedule applies, where
        <strong> "event date"</strong> means the first day of the event:
      </p>
      <dl>
        <dt>More than 45 days before the event date</dt>
        <dd>Full refund, less a handling fee of up to 5% (or INR 200, whichever is higher) to cover payment-gateway charges.</dd>
        <dt>Between 30 and 45 days before the event date</dt>
        <dd>75% refund of the fee paid.</dd>
        <dt>Between 15 and 29 days before the event date</dt>
        <dd>50% refund of the fee paid.</dd>
        <dt>Fewer than 15 days before the event date, or after the event has started</dt>
        <dd>No refund. With written consent of the organisers, you may nominate a substitute delegate from the same institution.</dd>
      </dl>
      <p>
        These are default terms. Specific events may publish more generous (or, in limited cases,
        different) refund terms; the event-specific terms will control.
      </p>

      <h2>3. Paper presentation fees</h2>
      <p>
        Where a conference requires a separate author/presenter registration and a paper has been
        accepted for presentation, the registration fee of at least one author is
        <strong> non-refundable</strong> after the date of acceptance. This is because the
        programme, proceedings and scheduling commitments are made on the basis of author
        confirmation.
      </p>

      <h2>4. Cancellation by SSFE</h2>
      <p>
        If SSFE cancels or postpones an event — whether due to force majeure, institutional
        circumstances, insufficient registrations, public-health guidance or any other reason
        beyond our reasonable control — registered participants are entitled to one of the
        following, at their option:
      </p>
      <ul>
        <li>A <strong>full refund</strong> of the registration fee paid.</li>
        <li>Transfer of the registration to the rescheduled dates or to an equivalent future SSFE event of comparable value, if offered.</li>
      </ul>
      <p>
        SSFE is not responsible for any ancillary costs incurred by participants (such as travel,
        accommodation, visa fees, loss of wages, or other consequential losses) as a result of
        cancellation, postponement or programme changes. Participants are encouraged to consider
        appropriate travel insurance.
      </p>

      <h2>5. How to request a refund</h2>
      <p>Refund requests must be made in writing by email to:</p>
      <ul>
        <li>General inbox: <a href="mailto:ssfineco@gmail.com">ssfineco@gmail.com</a>; or</li>
        <li>Secretary: <a href="mailto:secretary@ssfineco.com">secretary@ssfineco.com</a></li>
      </ul>
      <p>Please include in your request:</p>
      <ul>
        <li>Your full name and the name under which the payment was made.</li>
        <li>Transaction ID or payment reference number and the date of payment.</li>
        <li>Event name or membership category.</li>
        <li>Reason for the refund request.</li>
        <li>Bank account or payment-method details to which the refund should be credited.</li>
      </ul>

      <h2>6. Processing timelines</h2>
      <p>
        Refund requests are acknowledged within seven (7) business days of receipt. Approved
        refunds are initiated within fifteen (15) business days of approval. The time taken for
        the refunded amount to reflect in your account depends on your bank or payment method and
        is typically an additional five to ten (5–10) business days.
      </p>
      <p>
        Refunds are credited to the original payment instrument used for the transaction. Refunds
        cannot be paid to a different bank account or a different individual unless required by
        law or by the payment gateway's compliance rules.
      </p>

      <h2>7. Currency and bank charges</h2>
      <p>
        Payments are collected in Indian Rupees (INR) for Indian participants and in US Dollars
        (USD) for international participants, unless otherwise stated. Refunds are processed in the
        original currency of payment. Any foreign-exchange conversion differences, bank charges or
        payment-gateway fees applied outside of SSFE's control are not reimbursable.
      </p>

      <h2>8. Taxes</h2>
      <p>
        Where taxes (such as Goods and Services Tax) have been collected along with a fee, any
        refund will include the applicable tax component in accordance with law. Where taxes have
        already been remitted to the government, refund timelines may be adjusted to reflect the
        necessary adjustment with the tax authorities.
      </p>

      <h2>9. Disputes</h2>
      <p>
        If you are not satisfied with the response to your refund request, you may escalate the
        matter to our Grievance Officer at
        <a href="mailto:secretary@ssfineco.com"> secretary@ssfineco.com</a>. Unresolved disputes
        are governed by the jurisdiction and governing-law clause in our
        <a href="/terms"> Terms of Use</a>.
      </p>

      <h2>10. Changes to this policy</h2>
      <p>
        SSFE may update this policy from time to time. Changes take effect when posted on this
        page. For any event where an earlier version of this policy was in force at the time of
        your registration, that earlier version continues to apply to your registration unless
        both parties agree otherwise.
      </p>
    </LegalPage>
  );
}
