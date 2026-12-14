export const loadingProps = `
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

