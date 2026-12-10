export const loadingCompletion = `
  <span class="visually-hidden" role="status">Loading completion…</span>
  <section class="status-card" aria-hidden="true">
    <div class="section-heading completion-card-heading">
      <h2><span class="completion-card-toggle"><span class="completion-card-chevron"></span><span>Project</span></span></h2>
      <div class="completion-card-actions"><button type="button" class="quiet-button" disabled tabindex="-1"><span class="loading-action"></span></button></div>
    </div>
    <div class="completion completion-summary">
      <progress max="100"></progress>
    </div>
    <div class="completion completion-summary">
      <progress max="100"></progress>
    </div>
  </section>
  <section class="status-card" aria-hidden="true">
    <div class="section-heading completion-card-heading">
      <h2><span class="completion-card-toggle"><span class="completion-card-chevron"></span><span>Document</span></span></h2>
      <div class="completion-card-actions">
        <button type="button" class="quiet-button" disabled tabindex="-1"><span class="loading-action"></span></button>
        <button type="button" class="quiet-button" disabled tabindex="-1"><span class="loading-action"></span></button>
      </div>
    </div>
    <div class="completion completion-summary">
      <progress max="100"></progress>
    </div>
    <div class="completion completion-summary">
      <progress max="100"></progress>
    </div>
  </section>`;

export const loadingProperties = `
  <span class="visually-hidden" role="status">Loading properties…</span>
  <div class="section-heading properties-heading">
    <h2 id="properties-title">Current document properties</h2>
  </div>
  <div aria-hidden="true">
    <div class="property-grid">
      <div class="property-row">
        <label class="property-field"><span>componentType</span><select disabled tabindex="-1"><option></option></select></label>
        <label class="property-field"><span>lastReviewed</span><input disabled tabindex="-1" placeholder="YYYY-MM-DD"></label>
      </div>
      <fieldset class="property-field"><legend>Status</legend><div class="chip-bar">
        <span class="loading-chip">alpha</span><span class="loading-chip">beta</span><span class="loading-chip">in-review</span><span class="loading-chip">production</span><span class="loading-chip">deprecated</span>
      </div></fieldset>
      <fieldset class="property-field"><legend>Platforms</legend><div class="chip-bar">
        <span class="loading-chip">iOS</span><span class="loading-chip">Android</span><span class="loading-chip">Both</span><span class="loading-chip">Web</span>
      </div></fieldset>
      <label class="approve-field"><span>Approve document</span><input type="checkbox" disabled tabindex="-1"></label>
      <div class="property-field authors-field"><span>Authors</span><div class="author-chips"><span class="author-chip loading-shape">Loading</span></div></div>
    </div>
  </div>`;

export const loadingFooter = `
  <span class="visually-hidden" role="status">Loading watcher and sync status…</span>
  <section class="pending-syncs" aria-hidden="true">
    <header class="pending-syncs-heading"><span>Pending syncs (—)</span></header>
  </section>
  <section aria-hidden="true">
    <div class="section-heading watcher-heading">
      <div class="watcher-label"><span class="eyebrow">SOURCE WATCHER</span></div>
      <div class="watcher-controls"><span class="watcher-pill">—</span><button type="button" class="quiet-button" disabled tabindex="-1"><span class="loading-action"></span></button></div>
    </div>
  </section>
  <section aria-hidden="true">
    <div class="section-heading watcher-heading">
      <div class="watcher-label"><span class="eyebrow">DOCUMENTATION WATCHER</span></div>
      <div class="watcher-controls"><span class="watcher-pill">—</span><button type="button" class="quiet-button" disabled tabindex="-1"><span class="loading-action"></span></button></div>
    </div>
  </section>`;
