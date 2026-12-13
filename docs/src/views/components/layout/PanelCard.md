---
fileName: "[PanelCard.tsx](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/components/layout/PanelCard.tsx)"
componentType: reactComponent
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[ActivityPanel](src/views/components/ActivityPanel.md)"
  - "[BugsPanel](src/views/components/BugsPanel.md)"
  - "[ExpandableCompletionCard](src/views/components/display/ExpandableCompletionCard.md)"
---
# PanelCard
---
<!-- id:functionDescription -->
Renders a section using the panel card style.
<!-- /id:functionDescription -->
<!-- odm:description-hash:a86d2f87c01b8f9e504904e279e3099032cb6521df17b7c61daa7a9b19075ab8 -->
## Properties
---
<!-- id:extends -->

<!-- /id:extends -->
<!-- id:propsTable -->
<table>
<!-- id:propsTable.header -->
<tr>
<!-- id:propsTable.header.name -->
<th style="vertical-align: middle;">Name</th>
<!-- /id:propsTable.header.name -->
<!-- id:propsTable.header.type -->
<th style="vertical-align: middle; text-align: center;">Type</th>
<!-- /id:propsTable.header.type -->
<!-- id:propsTable.header.required -->
<th style="vertical-align: middle; text-align: center;">Required</th>
<!-- /id:propsTable.header.required -->
<!-- id:propsTable.header.default -->
<th style="vertical-align: middle; text-align: center;">Default</th>
<!-- /id:propsTable.header.default -->
<!-- id:propsTable.header.description -->
<th style="vertical-align: middle;">Description</th>
<!-- /id:propsTable.header.description -->
</tr>
<!-- /id:propsTable.header -->
<!-- id:propsTable.className -->
<tr>
<!-- id:propsTable.className.name -->
<td style="vertical-align: middle;"><code>className</code></td>
<!-- /id:propsTable.className.name -->
<!-- id:propsTable.className.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.className.type -->
<!-- id:propsTable.className.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.className.req -->
<!-- id:propsTable.className.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.className.default -->
<!-- id:propsTable.className.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.className.desciption -->
</tr>
<!-- /id:propsTable.className -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JSX.Element
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The panel card section.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:04cf484da7a7009d95ac1ea591b1529655105d16a61c2e351143254ed9420f52 -->

<!-- id:example -->
### Usage example

```tsx
// Replace argument placeholders with values from your application.
// arg1: PanelCardProps (required) - The section properties.
<PanelCard className={className} content={content} resource={resource} key={key} style={style} title={title} hidden={hidden} id={id} onFocus={onFocus} onBlur={onBlur} onPaste={onPaste} onDrop={onDrop} role={role} aria-label={arg1["aria-label"]} aria-multiline={arg1["aria-multiline"]} draggable={draggable} children={children} onChange={onChange} property={property} color={color} onScroll={onScroll} autoFocus={autoFocus} onKeyDown={onKeyDown} onMouseDown={onMouseDown} onClick={onClick} slot={slot} dir={dir} defaultChecked={defaultChecked} defaultValue={defaultValue} suppressContentEditableWarning={suppressContentEditableWarning} suppressHydrationWarning={suppressHydrationWarning} accessKey={accessKey} autoCapitalize={autoCapitalize} contentEditable={contentEditable} contextMenu={contextMenu} enterKeyHint={enterKeyHint} lang={lang} nonce={nonce} spellCheck={spellCheck} tabIndex={tabIndex} translate={translate} radioGroup={radioGroup} about={about} datatype={datatype} inlist={inlist} prefix={prefix} rel={rel} rev={rev} typeof={arg1["typeof"]} vocab={vocab} autoCorrect={autoCorrect} autoSave={autoSave} itemProp={itemProp} itemScope={itemScope} itemType={itemType} itemID={itemID} itemRef={itemRef} results={results} security={security} unselectable={unselectable} popover={popover} popoverTargetAction={popoverTargetAction} popoverTarget={popoverTarget} inert={inert} inputMode={inputMode} is={is} exportparts={exportparts} part={part} aria-activedescendant={arg1["aria-activedescendant"]} aria-atomic={arg1["aria-atomic"]} aria-autocomplete={arg1["aria-autocomplete"]} aria-braillelabel={arg1["aria-braillelabel"]} aria-brailleroledescription={arg1["aria-brailleroledescription"]} aria-busy={arg1["aria-busy"]} aria-checked={arg1["aria-checked"]} aria-colcount={arg1["aria-colcount"]} aria-colindex={arg1["aria-colindex"]} aria-colindextext={arg1["aria-colindextext"]} aria-colspan={arg1["aria-colspan"]} aria-controls={arg1["aria-controls"]} aria-current={arg1["aria-current"]} aria-describedby={arg1["aria-describedby"]} aria-description={arg1["aria-description"]} aria-details={arg1["aria-details"]} aria-disabled={arg1["aria-disabled"]} aria-dropeffect={arg1["aria-dropeffect"]} aria-errormessage={arg1["aria-errormessage"]} aria-expanded={arg1["aria-expanded"]} aria-flowto={arg1["aria-flowto"]} aria-grabbed={arg1["aria-grabbed"]} aria-haspopup={arg1["aria-haspopup"]} aria-hidden={arg1["aria-hidden"]} aria-invalid={arg1["aria-invalid"]} aria-keyshortcuts={arg1["aria-keyshortcuts"]} aria-labelledby={arg1["aria-labelledby"]} aria-level={arg1["aria-level"]} aria-live={arg1["aria-live"]} aria-modal={arg1["aria-modal"]} aria-multiselectable={arg1["aria-multiselectable"]} aria-orientation={arg1["aria-orientation"]} aria-owns={arg1["aria-owns"]} aria-placeholder={arg1["aria-placeholder"]} aria-posinset={arg1["aria-posinset"]} aria-pressed={arg1["aria-pressed"]} aria-readonly={arg1["aria-readonly"]} aria-relevant={arg1["aria-relevant"]} aria-required={arg1["aria-required"]} aria-roledescription={arg1["aria-roledescription"]} aria-rowcount={arg1["aria-rowcount"]} aria-rowindex={arg1["aria-rowindex"]} aria-rowindextext={arg1["aria-rowindextext"]} aria-rowspan={arg1["aria-rowspan"]} aria-selected={arg1["aria-selected"]} aria-setsize={arg1["aria-setsize"]} aria-sort={arg1["aria-sort"]} aria-valuemax={arg1["aria-valuemax"]} aria-valuemin={arg1["aria-valuemin"]} aria-valuenow={arg1["aria-valuenow"]} aria-valuetext={arg1["aria-valuetext"]} dangerouslySetInnerHTML={dangerouslySetInnerHTML} onCopy={onCopy} onCopyCapture={onCopyCapture} onCut={onCut} onCutCapture={onCutCapture} onPasteCapture={onPasteCapture} onCompositionEnd={onCompositionEnd} onCompositionEndCapture={onCompositionEndCapture} onCompositionStart={onCompositionStart} onCompositionStartCapture={onCompositionStartCapture} onCompositionUpdate={onCompositionUpdate} onCompositionUpdateCapture={onCompositionUpdateCapture} onFocusCapture={onFocusCapture} onBlurCapture={onBlurCapture} onChangeCapture={onChangeCapture} onBeforeInput={onBeforeInput} onBeforeInputCapture={onBeforeInputCapture} onInput={onInput} onInputCapture={onInputCapture} onReset={onReset} onResetCapture={onResetCapture} onSubmit={onSubmit} onSubmitCapture={onSubmitCapture} onInvalid={onInvalid} onInvalidCapture={onInvalidCapture} onLoad={onLoad} onLoadCapture={onLoadCapture} onError={onError} onErrorCapture={onErrorCapture} onKeyDownCapture={onKeyDownCapture} onKeyPress={onKeyPress} onKeyPressCapture={onKeyPressCapture} onKeyUp={onKeyUp} onKeyUpCapture={onKeyUpCapture} onAbort={onAbort} onAbortCapture={onAbortCapture} onCanPlay={onCanPlay} onCanPlayCapture={onCanPlayCapture} onCanPlayThrough={onCanPlayThrough} onCanPlayThroughCapture={onCanPlayThroughCapture} onDurationChange={onDurationChange} onDurationChangeCapture={onDurationChangeCapture} onEmptied={onEmptied} onEmptiedCapture={onEmptiedCapture} onEncrypted={onEncrypted} onEncryptedCapture={onEncryptedCapture} onEnded={onEnded} onEndedCapture={onEndedCapture} onLoadedData={onLoadedData} onLoadedDataCapture={onLoadedDataCapture} onLoadedMetadata={onLoadedMetadata} onLoadedMetadataCapture={onLoadedMetadataCapture} onLoadStart={onLoadStart} onLoadStartCapture={onLoadStartCapture} onPause={onPause} onPauseCapture={onPauseCapture} onPlay={onPlay} onPlayCapture={onPlayCapture} onPlaying={onPlaying} onPlayingCapture={onPlayingCapture} onProgress={onProgress} onProgressCapture={onProgressCapture} onRateChange={onRateChange} onRateChangeCapture={onRateChangeCapture} onSeeked={onSeeked} onSeekedCapture={onSeekedCapture} onSeeking={onSeeking} onSeekingCapture={onSeekingCapture} onStalled={onStalled} onStalledCapture={onStalledCapture} onSuspend={onSuspend} onSuspendCapture={onSuspendCapture} onTimeUpdate={onTimeUpdate} onTimeUpdateCapture={onTimeUpdateCapture} onVolumeChange={onVolumeChange} onVolumeChangeCapture={onVolumeChangeCapture} onWaiting={onWaiting} onWaitingCapture={onWaitingCapture} onAuxClick={onAuxClick} onAuxClickCapture={onAuxClickCapture} onClickCapture={onClickCapture} onContextMenu={onContextMenu} onContextMenuCapture={onContextMenuCapture} onDoubleClick={onDoubleClick} onDoubleClickCapture={onDoubleClickCapture} onDrag={onDrag} onDragCapture={onDragCapture} onDragEnd={onDragEnd} onDragEndCapture={onDragEndCapture} onDragEnter={onDragEnter} onDragEnterCapture={onDragEnterCapture} onDragExit={onDragExit} onDragExitCapture={onDragExitCapture} onDragLeave={onDragLeave} onDragLeaveCapture={onDragLeaveCapture} onDragOver={onDragOver} onDragOverCapture={onDragOverCapture} onDragStart={onDragStart} onDragStartCapture={onDragStartCapture} onDropCapture={onDropCapture} onMouseDownCapture={onMouseDownCapture} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} onMouseMove={onMouseMove} onMouseMoveCapture={onMouseMoveCapture} onMouseOut={onMouseOut} onMouseOutCapture={onMouseOutCapture} onMouseOver={onMouseOver} onMouseOverCapture={onMouseOverCapture} onMouseUp={onMouseUp} onMouseUpCapture={onMouseUpCapture} onSelect={onSelect} onSelectCapture={onSelectCapture} onTouchCancel={onTouchCancel} onTouchCancelCapture={onTouchCancelCapture} onTouchEnd={onTouchEnd} onTouchEndCapture={onTouchEndCapture} onTouchMove={onTouchMove} onTouchMoveCapture={onTouchMoveCapture} onTouchStart={onTouchStart} onTouchStartCapture={onTouchStartCapture} onPointerDown={onPointerDown} onPointerDownCapture={onPointerDownCapture} onPointerMove={onPointerMove} onPointerMoveCapture={onPointerMoveCapture} onPointerUp={onPointerUp} onPointerUpCapture={onPointerUpCapture} onPointerCancel={onPointerCancel} onPointerCancelCapture={onPointerCancelCapture} onPointerEnter={onPointerEnter} onPointerLeave={onPointerLeave} onPointerOver={onPointerOver} onPointerOverCapture={onPointerOverCapture} onPointerOut={onPointerOut} onPointerOutCapture={onPointerOutCapture} onGotPointerCapture={onGotPointerCapture} onGotPointerCaptureCapture={onGotPointerCaptureCapture} onLostPointerCapture={onLostPointerCapture} onLostPointerCaptureCapture={onLostPointerCaptureCapture} onScrollCapture={onScrollCapture} onScrollEnd={onScrollEnd} onScrollEndCapture={onScrollEndCapture} onWheel={onWheel} onWheelCapture={onWheelCapture} onAnimationStart={onAnimationStart} onAnimationStartCapture={onAnimationStartCapture} onAnimationEnd={onAnimationEnd} onAnimationEndCapture={onAnimationEndCapture} onAnimationIteration={onAnimationIteration} onAnimationIterationCapture={onAnimationIterationCapture} onToggle={onToggle} onBeforeToggle={onBeforeToggle} onTransitionCancel={onTransitionCancel} onTransitionCancelCapture={onTransitionCancelCapture} onTransitionEnd={onTransitionEnd} onTransitionEndCapture={onTransitionEndCapture} onTransitionRun={onTransitionRun} onTransitionRunCapture={onTransitionRunCapture} onTransitionStart={onTransitionStart} onTransitionStartCapture={onTransitionStartCapture} />;
```
<!-- /id:example -->
<!-- odm:example-hash:bd6de99b2ff31f51764a103061a8194b74c90fc1355a3ed8414d3cdd6a7d6e4e -->

### Side effects

<!-- id:function-sideEffects -->
Needs review.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->



---
<br>
<br>

<!-- component-type:reactComponent -->

<!-- odm:generated-baseline:eyJbXCJQYW5lbENhcmRcIixcImxheW91dDpzdGFydFwiXSI6eyJnZW5lcmF0ZWQiOiI0ODI1MjE1YWM3NGI1ZmI1MmE1ODAzMGNhNTFmOWUzMWZkZGFiNDUwODRlMDcyOTIzMzM5YzcwMDYyOGMxYjRiIiwic2VsZWN0ZWQiOiI0ODI1MjE1YWM3NGI1ZmI1MmE1ODAzMGNhNTFmOWUzMWZkZGFiNDUwODRlMDcyOTIzMzM5YzcwMDYyOGMxYjRiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUGFuZWxDYXJkXCIsXCJmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImE4NmQyZjg3YzAxYjhmOWU1MDQ5MDRlMjc5ZTMwOTkwMzJjYjY1MjFkZjE3YjdjNjFkYWE3YTliMTkwNzVhYjgiLCJzZWxlY3RlZCI6ImE4NmQyZjg3YzAxYjhmOWU1MDQ5MDRlMjc5ZTMwOTkwMzJjYjY1MjFkZjE3YjdjNjFkYWE3YTliMTkwNzVhYjgiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQYW5lbENhcmRcIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQYW5lbENhcmRcIixcImV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsInNlbGVjdGVkIjoiZTNiMGM0NDI5OGZjMWMxNDlhZmJmNGM4OTk2ZmI5MjQyN2FlNDFlNDY0OWI5MzRjYTQ5NTk5MWI3ODUyYjg1NSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlBhbmVsQ2FyZFwiLFwibGF5b3V0OmV4dGVuZHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlBhbmVsQ2FyZFwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI4Y2E1MDBmZDU1NGVkNmQ0NDAxMDVmMTdlN2Y0MTVkY2UwZDRiNmY2YzlhMWQ5NzhkYTg2YTBmYjdhM2NhYmRlIiwic2VsZWN0ZWQiOiI4Y2E1MDBmZDU1NGVkNmQ0NDAxMDVmMTdlN2Y0MTVkY2UwZDRiNmY2YzlhMWQ5NzhkYTg2YTBmYjdhM2NhYmRlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUGFuZWxDYXJkXCIsXCJsYXlvdXQ6cHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwic2VsZWN0ZWQiOiI3NWExMWRhNDRjODAyNDg2YmM2ZjY1NjQwYWE0OGE3MzBmMGY2ODRjNWMwN2E0MmJhM2NkMTczNWViM2ZiMDcwIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUGFuZWxDYXJkXCIsXCJyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjBiOTU2MjVkZmVmZjczMDI0MmY0ZjIxOTMzZDUwZGRiNmFiYzI5YzdkODljOWU4NzkzN2FhMGZiZmE2NjkzMTMiLCJzZWxlY3RlZCI6IjBiOTU2MjVkZmVmZjczMDI0MmY0ZjIxOTMzZDUwZGRiNmFiYzI5YzdkODljOWU4NzkzN2FhMGZiZmE2NjkzMTMiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQYW5lbENhcmRcIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQYW5lbENhcmRcIixcImZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDRjZjQ4NGRhN2E3MDA5ZDk1YWMxZWE1OTFiMTUyOTY1NTEwNWQxNmE2MWMyZTM1MTE0MzI1NGVkOTQyMGY1MiIsInNlbGVjdGVkIjoiMDRjZjQ4NGRhN2E3MDA5ZDk1YWMxZWE1OTFiMTUyOTY1NTEwNWQxNmE2MWMyZTM1MTE0MzI1NGVkOTQyMGY1MiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlBhbmVsQ2FyZFwiLFwibGF5b3V0OmZ1bmN0aW9uLXJldHVybkRldGFpbHNcIl0iOnsiZ2VuZXJhdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsInNlbGVjdGVkIjoiNzVhMTFkYTQ0YzgwMjQ4NmJjNmY2NTY0MGFhNDhhNzMwZjBmNjg0YzVjMDdhNDJiYTNjZDE3MzVlYjNmYjA3MCIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlBhbmVsQ2FyZFwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiJiZDZkZTk5YjJmZjMxZjUxNzY0YTEwMzA2MWE4MTk0Yjc0YzkwZmMxMzU1YTNlZDg0MTRkM2NkZDZhN2Q2ZTRlIiwic2VsZWN0ZWQiOiJiZDZkZTk5YjJmZjMxZjUxNzY0YTEwMzA2MWE4MTk0Yjc0YzkwZmMxMzU1YTNlZDg0MTRkM2NkZDZhN2Q2ZTRlIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUGFuZWxDYXJkXCIsXCJsYXlvdXQ6ZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwic2VsZWN0ZWQiOiIwMWJhNDcxOWM4MGI2ZmU5MTFiMDkxYTdjMDUxMjRiNjRlZWVjZTk2NGUwOWMwNThlZjhmOTgwNWRhY2E1NDZiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUGFuZWxDYXJkXCIsXCJmdW5jdGlvbi1zaWRlRWZmZWN0c1wiXSI6eyJnZW5lcmF0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwic2VsZWN0ZWQiOiJjMmVjM2QzNDkxZGFjMDhlMjc4YjBjMDg5ZTAwODM3NjMwY2MyMjJkNzllZjZkMzg1YzNmZTA5ZGZmMzEzYzAyIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUGFuZWxDYXJkXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlBhbmVsQ2FyZFwiLFwiZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJzZWxlY3RlZCI6ImMyZWMzZDM0OTFkYWMwOGUyNzhiMGMwODllMDA4Mzc2MzBjYzIyMmQ3OWVmNmQzODVjM2ZlMDlkZmYzMTNjMDIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQYW5lbENhcmRcIixcImxheW91dDpmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlBhbmVsQ2FyZFwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlBhbmVsQ2FyZFwiLFwibGF5b3V0OmZ1bmN0aW9uLWVudmlyb25tZW50XCJdIjp7ImdlbmVyYXRlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJzZWxlY3RlZCI6IjY2NzVmMDlkNDgwYjA4ZGQ3MmZmOTJjZWU3ZTBkMmZmYjMxOGEzODcyZjc2OWY0NTU5ZjUwOTU3MzJmMjQwYjkiLCJjb25maXJtZWQiOnRydWV9fQ -->
<!-- odm:template-baseline:eyJ2ZXJzaW9uIjoxLCJjb21wb25lbnRUeXBlIjoicmVhY3RDb21wb25lbnQiLCJzZWN0aW9ucyI6W3sicGF0aCI6W10sImhhc2giOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MiwidGl0bGUiOiJDb21wb25lbnQgY29udHJhY3QiLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiJkMmEwMGMyMTQ2ZmMyNjlhMThhMTlhMGNhYTc1ZDQxNDRhYmRmNjgzZTExNjAxNDVhYzNkYzA5ZjBhNzM2ZjQyIiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6Ijk1MDA0ZTdkNmQ0MDc0OTMwM2MzYjUxYmVkZmFkNDNkYjM3MzY1Yzg1NmJlZDAxNmUyMmI2ZDlhNWFmODRhMTciLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIxLiBBUEkgYW5kIHJlbmRlcmluZyIsIm9jY3VycmVuY2UiOjF9XSwiaGFzaCI6ImE5NWY4Yjg4ZmI0NjNmMmEwY2VhMWQwMjNiNWIyNDY2OTIzYzA1ZTMzNDAyZjU1NmU1NTQ1N2MzMWEyZGFiNTIiLCJhbWJpZ3VvdXMiOmZhbHNlfSx7InBhdGgiOlt7ImxldmVsIjoxLCJ0aXRsZSI6IlRvIERvIiwib2NjdXJyZW5jZSI6MX0seyJsZXZlbCI6MiwidGl0bGUiOiIyLiBBY2Nlc3NpYmlsaXR5IGFuZCBwcmVzZW50YXRpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiIwY2ZiYThiNTBjZjZlNTI5YjM3NzY1OGNkNzY5ZTI4ODdkNjJkOGExMjdhNjA2NTkwNjQ4NzYwNWZjNTRhOWFkIiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiMy4gVmVyaWZpY2F0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiMjlhM2ZiODhhNjk0MWRlMmRmMDRhOTViMjk4ZmExNjJjNWE2ZjY1ZTk5Y2FiZGY4M2FlYWU5ZWVhNjgzNDU4MSIsImFtYmlndW91cyI6ZmFsc2V9LHsicGF0aCI6W3sibGV2ZWwiOjEsInRpdGxlIjoiVG8gRG8iLCJvY2N1cnJlbmNlIjoxfSx7ImxldmVsIjoyLCJ0aXRsZSI6IlJlbmRlcmluZyBhbmQgaW50ZXJhY3Rpb24iLCJvY2N1cnJlbmNlIjoxfV0sImhhc2giOiI5ZTM0MDI4ZmJhYjk2ZmIzNzJmNGJjMzBkMTE0MTk1ZDE5YTJkMzMzYWY1NzBlMzZlMDcyZjZmZGFlODY4MmU4IiwiYW1iaWd1b3VzIjpmYWxzZX0seyJwYXRoIjpbeyJsZXZlbCI6MSwidGl0bGUiOiJUbyBEbyIsIm9jY3VycmVuY2UiOjF9LHsibGV2ZWwiOjIsInRpdGxlIjoiUmV2aWV3IGFuZCBjb21wbGV0aW9uIiwib2NjdXJyZW5jZSI6MX1dLCJoYXNoIjoiZjNkODA4MWUxZDQ4OWI2ZGU1ZTM4N2Y3NzljZDUwMTFhMzE0OWNjNTFjYTIzYzBmYmZhYWZmNjBhMjkyMzIwZCIsImFtYmlndW91cyI6ZmFsc2V9XX0 -->

<!-- DOC-BODY -->
## Component contract

---

- **Purpose and markup:** [Semantic HTML, children, and composition rules]
- **Props and events:** [Controlled state, defaults, refs, and event forwarding]
- **Runtime:** [Client-only behavior, server rendering, or both]
- **Interaction:** [Keyboard, pointer, focus, and disabled behavior if interactive]

# To Do

---

## 1. API and rendering

---

- [ ] Props and supported children are typed without leaking invalid attributes into the DOM.
- [ ] Native HTML semantics are used before adding custom ARIA roles.
- [ ] Controlled values and initial/default values are not mixed unintentionally.
- [ ] Render remains pure; effects clean up listeners, timers, and async work.
- [ ] Browser-only APIs are not accessed during server render.
- [ ] IDs and initial content remain consistent across server render and hydration.
- [ ] Raw HTML is avoided or sanitized through a trusted, documented boundary.

## 2. Accessibility and presentation

---

- [ ] Interactive elements have names, keyboard support, visible focus, and appropriate state.
- [ ] Links navigate and buttons perform actions; form button types are intentional.
- [ ] Loading, empty, error, and disabled states are checked only if implemented.
- [ ] Zoom, narrow viewports, long content, themes, and reduced motion remain usable.
- [ ] Event/ref forwarding preserves consumer behavior and documented composition.
- [ ] Memoization and expensive rendering optimizations are based on evidence.

## 3. Verification

---

- [ ] React Testing Library tests exercise rendered roles, content, and user-visible outcomes.
- [ ] Browser checks cover layout, focus, keyboard input, and hydration where relevant.
- [ ] Examples show supported variants and state ownership.

## Rendering and interaction

---

- [ ] Rendering remains pure and effects clean up their work where applicable.
- [ ] Hooks follow the Rules of Hooks where used.
- [ ] Browser-only APIs are accessed only in a compatible runtime.
- [ ] Interactive content has appropriate semantics, accessible names, and keyboard behavior.
- [ ] Tests cover user-visible behavior and lifecycle changes where relevant.

## Review and completion

---

- [ ] Solves a clearly defined user or product need.
- [ ] Has a focused responsibility; unrelated behavior lives elsewhere.
- [ ] API is understandable and appropriately small.
- [ ] Names describe intent, and required, optional, and mutually exclusive inputs are clear.
- [ ] The public API avoids exposing internal implementation details.
- [ ] Defaults are intentional and documented.
- [ ] Public types are exported where consumers need them.
- [ ] Types reject invalid combinations where practical.
- [ ] No unnecessary `any`; external data is validated at the boundary.
- [ ] Avoids unnecessary dependencies and abstractions.
- [ ] No avoidable duplication or overengineering.
- [ ] Does not silently swallow errors that need to be handled.
- [ ] Invalid, missing, delayed, or unavailable inputs and recoverable failures have defined outcomes, including unavailable permissions or network access where relevant.
- [ ] Repeated actions and concurrent work are handled safely where applicable.
- [ ] Logs useful diagnostic information without leaking sensitive data.
- [ ] Cleans up subscriptions, timers, listeners, and async work.
- [ ] Stale asynchronous results cannot update invalid or unmounted state.
- [ ] Any optimization is based on evidence, not assumption.
- [ ] Performance is acceptable for the intended use.
- [ ] Tests cover important behavior, including repeated actions where relevant, not just implementation.
- [ ] Mocks external dependencies at a clear boundary.
- [ ] Uses user-facing queries where possible.
- [ ] Avoids testing internal state or implementation details.
- [ ] Naming and file organization follow project conventions.
- [ ] No dead code, debug logging, or unrelated changes.
- [ ] Implementation is complete and reviewed.
- [ ] Type checking, linting, and relevant tests pass.
- [ ] Documentation is current.
- [ ] Requirements, relevant states, callbacks, and edge cases are documented with examples where useful.
- [ ] Documents required setup, dependencies, and platform limitations.
- [ ] Includes migration notes if the API changes.
- [ ] Changes are compatible with the project’s release process.
