---
fileName: "[PropertiesForm.tsx](vscode://file/storage/Projects/Obsidian%20Documentation%20Manager/src/views/components/forms/PropertiesForm.tsx)"
componentType: reactComponent
Status: alpha
Platforms: Both
lastReviewed: 2026-12-08
reviewedBy: ""
Author:
  - deadman
whereUsed:
  - "[ActivityPanel](src/views/components/ActivityPanel.md)"
---
# PropertiesForm
---
<!-- id:functionDescription -->
Renders editable document properties and component suggestions.
<!-- /id:functionDescription -->
<!-- odm:description-hash:9ae9718462dab35ebdb55456d6b9e251300ad9bdd6929e4f1e3deecb986b361b -->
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
<!-- id:propsTable.properties -->
<tr>
<!-- id:propsTable.properties.name -->
<td style="vertical-align: middle;"><code>properties</code></td>
<!-- /id:propsTable.properties.name -->
<!-- id:propsTable.properties.type -->
<td style="vertical-align: middle; text-align: center;"><code>PanelProperty[]</code></td>
<!-- /id:propsTable.properties.type -->
<!-- id:propsTable.properties.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.properties.req -->
<!-- id:propsTable.properties.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.properties.default -->
<!-- id:propsTable.properties.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.properties.desciption -->
</tr>
<!-- /id:propsTable.properties -->
<!-- id:propsTable.documentKey -->
<tr>
<!-- id:propsTable.documentKey.name -->
<td style="vertical-align: middle;"><code>documentKey</code></td>
<!-- /id:propsTable.documentKey.name -->
<!-- id:propsTable.documentKey.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.documentKey.type -->
<!-- id:propsTable.documentKey.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.documentKey.req -->
<!-- id:propsTable.documentKey.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.documentKey.default -->
<!-- id:propsTable.documentKey.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.documentKey.desciption -->
</tr>
<!-- /id:propsTable.documentKey -->
<!-- id:propsTable.currentUser -->
<tr>
<!-- id:propsTable.currentUser.name -->
<td style="vertical-align: middle;"><code>currentUser</code></td>
<!-- /id:propsTable.currentUser.name -->
<!-- id:propsTable.currentUser.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.currentUser.type -->
<!-- id:propsTable.currentUser.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.currentUser.req -->
<!-- id:propsTable.currentUser.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.currentUser.default -->
<!-- id:propsTable.currentUser.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.currentUser.desciption -->
</tr>
<!-- /id:propsTable.currentUser -->
<!-- id:propsTable.values -->
<tr>
<!-- id:propsTable.values.name -->
<td style="vertical-align: middle;"><code>values</code></td>
<!-- /id:propsTable.values.name -->
<!-- id:propsTable.values.type -->
<td style="vertical-align: middle; text-align: center;"><code>Record<string, DocPropertyValue></code></td>
<!-- /id:propsTable.values.type -->
<!-- id:propsTable.values.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.values.req -->
<!-- id:propsTable.values.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.values.default -->
<!-- id:propsTable.values.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.values.desciption -->
</tr>
<!-- /id:propsTable.values -->
<!-- id:propsTable.formRef -->
<tr>
<!-- id:propsTable.formRef.name -->
<td style="vertical-align: middle;"><code>formRef</code></td>
<!-- /id:propsTable.formRef.name -->
<!-- id:propsTable.formRef.type -->
<td style="vertical-align: middle; text-align: center;"><code>RefObject<HTMLFormElement | null></code></td>
<!-- /id:propsTable.formRef.type -->
<!-- id:propsTable.formRef.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.formRef.req -->
<!-- id:propsTable.formRef.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.formRef.default -->
<!-- id:propsTable.formRef.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.formRef.desciption -->
</tr>
<!-- /id:propsTable.formRef -->
<!-- id:propsTable.componentSuggestion -->
<tr>
<!-- id:propsTable.componentSuggestion.name -->
<td style="vertical-align: middle;"><code>componentSuggestion</code></td>
<!-- /id:propsTable.componentSuggestion.name -->
<!-- id:propsTable.componentSuggestion.type -->
<td style="vertical-align: middle; text-align: center;"><code>string</code></td>
<!-- /id:propsTable.componentSuggestion.type -->
<!-- id:propsTable.componentSuggestion.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.componentSuggestion.req -->
<!-- id:propsTable.componentSuggestion.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.componentSuggestion.default -->
<!-- id:propsTable.componentSuggestion.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.componentSuggestion.desciption -->
</tr>
<!-- /id:propsTable.componentSuggestion -->
<!-- id:propsTable.suggestionBusy -->
<tr>
<!-- id:propsTable.suggestionBusy.name -->
<td style="vertical-align: middle;"><code>suggestionBusy</code></td>
<!-- /id:propsTable.suggestionBusy.name -->
<!-- id:propsTable.suggestionBusy.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.suggestionBusy.type -->
<!-- id:propsTable.suggestionBusy.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.suggestionBusy.req -->
<!-- id:propsTable.suggestionBusy.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.suggestionBusy.default -->
<!-- id:propsTable.suggestionBusy.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.suggestionBusy.desciption -->
</tr>
<!-- /id:propsTable.suggestionBusy -->
<!-- id:propsTable.removeBusy -->
<tr>
<!-- id:propsTable.removeBusy.name -->
<td style="vertical-align: middle;"><code>removeBusy</code></td>
<!-- /id:propsTable.removeBusy.name -->
<!-- id:propsTable.removeBusy.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.removeBusy.type -->
<!-- id:propsTable.removeBusy.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.removeBusy.req -->
<!-- id:propsTable.removeBusy.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.removeBusy.default -->
<!-- id:propsTable.removeBusy.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.removeBusy.desciption -->
</tr>
<!-- /id:propsTable.removeBusy -->
<!-- id:propsTable.removeDisabled -->
<tr>
<!-- id:propsTable.removeDisabled.name -->
<td style="vertical-align: middle;"><code>removeDisabled</code></td>
<!-- /id:propsTable.removeDisabled.name -->
<!-- id:propsTable.removeDisabled.type -->
<td style="vertical-align: middle; text-align: center;"><code>boolean</code></td>
<!-- /id:propsTable.removeDisabled.type -->
<!-- id:propsTable.removeDisabled.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.removeDisabled.req -->
<!-- id:propsTable.removeDisabled.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.removeDisabled.default -->
<!-- id:propsTable.removeDisabled.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.removeDisabled.desciption -->
</tr>
<!-- /id:propsTable.removeDisabled -->
<!-- id:propsTable.onRemoveProperty -->
<tr>
<!-- id:propsTable.onRemoveProperty.name -->
<td style="vertical-align: middle;"><code>onRemoveProperty</code></td>
<!-- /id:propsTable.onRemoveProperty.name -->
<!-- id:propsTable.onRemoveProperty.type -->
<td style="vertical-align: middle; text-align: center;"><code>((key: string) => void) | undefined</code></td>
<!-- /id:propsTable.onRemoveProperty.type -->
<!-- id:propsTable.onRemoveProperty.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.onRemoveProperty.req -->
<!-- id:propsTable.onRemoveProperty.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onRemoveProperty.default -->
<!-- id:propsTable.onRemoveProperty.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onRemoveProperty.desciption -->
</tr>
<!-- /id:propsTable.onRemoveProperty -->
<!-- id:propsTable.onComponentSuggestion -->
<tr>
<!-- id:propsTable.onComponentSuggestion.name -->
<td style="vertical-align: middle;"><code>onComponentSuggestion</code></td>
<!-- /id:propsTable.onComponentSuggestion.name -->
<!-- id:propsTable.onComponentSuggestion.type -->
<td style="vertical-align: middle; text-align: center;"><code>((accept: boolean) => void) | undefined</code></td>
<!-- /id:propsTable.onComponentSuggestion.type -->
<!-- id:propsTable.onComponentSuggestion.req -->
<td style="vertical-align: middle; text-align: center;"><code>false</code></td>
<!-- /id:propsTable.onComponentSuggestion.req -->
<!-- id:propsTable.onComponentSuggestion.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onComponentSuggestion.default -->
<!-- id:propsTable.onComponentSuggestion.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onComponentSuggestion.desciption -->
</tr>
<!-- /id:propsTable.onComponentSuggestion -->
<!-- id:propsTable.onChange -->
<tr>
<!-- id:propsTable.onChange.name -->
<td style="vertical-align: middle;"><code>onChange</code></td>
<!-- /id:propsTable.onChange.name -->
<!-- id:propsTable.onChange.type -->
<td style="vertical-align: middle; text-align: center;"><code>(key: string, value: DocPropertyValue) => void</code></td>
<!-- /id:propsTable.onChange.type -->
<!-- id:propsTable.onChange.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onChange.req -->
<!-- id:propsTable.onChange.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onChange.default -->
<!-- id:propsTable.onChange.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onChange.desciption -->
</tr>
<!-- /id:propsTable.onChange -->
<!-- id:propsTable.onTextFocus -->
<tr>
<!-- id:propsTable.onTextFocus.name -->
<td style="vertical-align: middle;"><code>onTextFocus</code></td>
<!-- /id:propsTable.onTextFocus.name -->
<!-- id:propsTable.onTextFocus.type -->
<td style="vertical-align: middle; text-align: center;"><code>() => void</code></td>
<!-- /id:propsTable.onTextFocus.type -->
<!-- id:propsTable.onTextFocus.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onTextFocus.req -->
<!-- id:propsTable.onTextFocus.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onTextFocus.default -->
<!-- id:propsTable.onTextFocus.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onTextFocus.desciption -->
</tr>
<!-- /id:propsTable.onTextFocus -->
<!-- id:propsTable.onTextBlur -->
<tr>
<!-- id:propsTable.onTextBlur.name -->
<td style="vertical-align: middle;"><code>onTextBlur</code></td>
<!-- /id:propsTable.onTextBlur.name -->
<!-- id:propsTable.onTextBlur.type -->
<td style="vertical-align: middle; text-align: center;"><code>(nextTextInput: boolean) => void</code></td>
<!-- /id:propsTable.onTextBlur.type -->
<!-- id:propsTable.onTextBlur.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onTextBlur.req -->
<!-- id:propsTable.onTextBlur.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onTextBlur.default -->
<!-- id:propsTable.onTextBlur.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onTextBlur.desciption -->
</tr>
<!-- /id:propsTable.onTextBlur -->
<!-- id:propsTable.onSubmit -->
<tr>
<!-- id:propsTable.onSubmit.name -->
<td style="vertical-align: middle;"><code>onSubmit</code></td>
<!-- /id:propsTable.onSubmit.name -->
<!-- id:propsTable.onSubmit.type -->
<td style="vertical-align: middle; text-align: center;"><code>(event: FormEvent<HTMLFormElement>) => void</code></td>
<!-- /id:propsTable.onSubmit.type -->
<!-- id:propsTable.onSubmit.req -->
<td style="vertical-align: middle; text-align: center;"><code>true</code></td>
<!-- /id:propsTable.onSubmit.req -->
<!-- id:propsTable.onSubmit.default -->
<td style="vertical-align: middle; text-align: center;"><code>-</code></td>
<!-- /id:propsTable.onSubmit.default -->
<!-- id:propsTable.onSubmit.desciption -->
<td style="vertical-align: middle;"></td>
<!-- /id:propsTable.onSubmit.desciption -->
</tr>
<!-- /id:propsTable.onSubmit -->
</table>
<!-- /id:propsTable -->

<!-- id:returns -->
### Returns: JSX.Element
<!-- /id:returns -->
<!-- id:function-returnDetails -->
The document properties form.
<!-- /id:function-returnDetails -->
<!-- odm:function-detail-hash:function-returnDetails:c4943ab4127ccc08d98aa7232afb07073047ee94996c6b93fd7fd8d5b0d00ea5 -->

<!-- id:example -->
### Usage example

```tsx
// Replace argument placeholders with values from your application.
// arg1: PropertiesFormProps (required) - The properties form options.
<PropertiesForm properties={properties} documentKey={documentKey} currentUser={currentUser} values={values} formRef={formRef} componentSuggestion={componentSuggestion} suggestionBusy={suggestionBusy} removeBusy={removeBusy} removeDisabled={removeDisabled} onRemoveProperty={onRemoveProperty} onComponentSuggestion={onComponentSuggestion} onChange={onChange} onTextFocus={onTextFocus} onTextBlur={onTextBlur} onSubmit={onSubmit} />;
```

Returned component structure (schematic; props, HTML elements, and conditions omitted):

```text
<Fragment />
```
<!-- /id:example -->
<!-- odm:example-hash:321d81b9e167aeb7cf9dd4d5ccc14e9bc20b5a3fcf1ee0bdc9f7433c4c692193 -->

### Side effects

<!-- id:function-sideEffects -->
Needs review. Observed calls: `properties.some`, `properties.find`, `properties.map`.
<!-- /id:function-sideEffects -->
<!-- odm:function-detail-hash:function-sideEffects:9ed70873cb8ef868a08fa65d8c26d1f4132910db63bb8a7307497064684ab86a -->

### Failure behavior

<!-- id:function-failureBehavior -->
Needs review.
<!-- /id:function-failureBehavior -->
<!-- odm:function-detail-hash:function-failureBehavior:c2ec3d3491dac08e278b0c089e00837630cc222d79ef6d385c3fe09dff313c02 -->

### Environment

<!-- id:function-environment -->
Needs review. Observed imports: `../fields/PropertyEditor`, `react`, `../display/StatusMessage`, `../fields/inputEvents`.
<!-- /id:function-environment -->
<!-- odm:function-detail-hash:function-environment:35597e93c0d38f7bc0c9adc7e8d2f5849032cb2a7223435eb75a03439d2feb0e -->


---
<br>
<br>

## Bugs
---
<!-- id:bugs -->

<!-- /id:bugs -->
<!-- component-type:reactComponent -->

<!-- odm:generated-baseline:eyJbXCJQcm9wZXJ0aWVzRm9ybVwiLFwibGF5b3V0OnN0YXJ0XCJdIjp7ImdlbmVyYXRlZCI6IjhjNjFhMTg5MmU1ODZlMjgzYTg3MTZlMTNmYTdmNDI3N2E0Mzk4MTQ2NWQ3NjVlZGUwYmVhOTQ3NTdjM2M5YjAiLCJzZWxlY3RlZCI6IjhjNjFhMTg5MmU1ODZlMjgzYTg3MTZlMTNmYTdmNDI3N2E0Mzk4MTQ2NWQ3NjVlZGUwYmVhOTQ3NTdjM2M5YjAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9wZXJ0aWVzRm9ybVwiLFwiZnVuY3Rpb25EZXNjcmlwdGlvblwiXSI6eyJnZW5lcmF0ZWQiOiI5YWU5NzE4NDYyZGFiMzVlYmRiNTU0NTZkNmI5ZTI1MTMwMGFkOWJkZDY5MjllNGYxZTNkZWVjYjk4NmIzNjFiIiwic2VsZWN0ZWQiOiI5YWU5NzE4NDYyZGFiMzVlYmRiNTU0NTZkNmI5ZTI1MTMwMGFkOWJkZDY5MjllNGYxZTNkZWVjYjk4NmIzNjFiIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvcGVydGllc0Zvcm1cIixcImxheW91dDpmdW5jdGlvbkRlc2NyaXB0aW9uXCJdIjp7ImdlbmVyYXRlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJzZWxlY3RlZCI6ImUzYjBjNDQyOThmYzFjMTQ5YWZiZjRjODk5NmZiOTI0MjdhZTQxZTQ2NDliOTM0Y2E0OTU5OTFiNzg1MmI4NTUiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9wZXJ0aWVzRm9ybVwiLFwiZXh0ZW5kc1wiXSI6eyJnZW5lcmF0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1Iiwic2VsZWN0ZWQiOiJlM2IwYzQ0Mjk4ZmMxYzE0OWFmYmY0Yzg5OTZmYjkyNDI3YWU0MWU0NjQ5YjkzNGNhNDk1OTkxYjc4NTJiODU1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvcGVydGllc0Zvcm1cIixcImxheW91dDpleHRlbmRzXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9wZXJ0aWVzRm9ybVwiLFwicHJvcHNUYWJsZVwiXSI6eyJnZW5lcmF0ZWQiOiJmOGY0NDVlZDhjMDNhZWUyYWFjZWJjZGUzZTJkNzQxZjc2ODM1NDAzNjliOGI5MzFmN2NhNzUzMzVhYTU2NWZjIiwic2VsZWN0ZWQiOiJmOGY0NDVlZDhjMDNhZWUyYWFjZWJjZGUzZTJkNzQxZjc2ODM1NDAzNjliOGI5MzFmN2NhNzUzMzVhYTU2NWZjIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvcGVydGllc0Zvcm1cIixcImxheW91dDpwcm9wc1RhYmxlXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9wZXJ0aWVzRm9ybVwiLFwicmV0dXJuc1wiXSI6eyJnZW5lcmF0ZWQiOiIwYjk1NjI1ZGZlZmY3MzAyNDJmNGYyMTkzM2Q1MGRkYjZhYmMyOWM3ZDg5YzllODc5MzdhYTBmYmZhNjY5MzEzIiwic2VsZWN0ZWQiOiIwYjk1NjI1ZGZlZmY3MzAyNDJmNGYyMTkzM2Q1MGRkYjZhYmMyOWM3ZDg5YzllODc5MzdhYTBmYmZhNjY5MzEzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvcGVydGllc0Zvcm1cIixcImxheW91dDpyZXR1cm5zXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9wZXJ0aWVzRm9ybVwiLFwiZnVuY3Rpb24tcmV0dXJuRGV0YWlsc1wiXSI6eyJnZW5lcmF0ZWQiOiJjNDk0M2FiNDEyN2NjYzA4ZDk4YWE3MjMyYWZiMDcwNzMwNDdlZTk0OTk2YzZiOTNmZDdmZDhkNWIwZDAwZWE1Iiwic2VsZWN0ZWQiOiJjNDk0M2FiNDEyN2NjYzA4ZDk4YWE3MjMyYWZiMDcwNzMwNDdlZTk0OTk2YzZiOTNmZDdmZDhkNWIwZDAwZWE1IiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvcGVydGllc0Zvcm1cIixcImxheW91dDpmdW5jdGlvbi1yZXR1cm5EZXRhaWxzXCJdIjp7ImdlbmVyYXRlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJzZWxlY3RlZCI6Ijc1YTExZGE0NGM4MDI0ODZiYzZmNjU2NDBhYTQ4YTczMGYwZjY4NGM1YzA3YTQyYmEzY2QxNzM1ZWIzZmIwNzAiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9wZXJ0aWVzRm9ybVwiLFwiZXhhbXBsZVwiXSI6eyJnZW5lcmF0ZWQiOiIzMjFkODFiOWUxNjdhZWI3Y2Y5ZGQ0ZDVjY2MxNGU5YmMyMGI1YTNmY2YxZWUwYmRjOWY3NDMzYzRjNjkyMTkzIiwic2VsZWN0ZWQiOiIzMjFkODFiOWUxNjdhZWI3Y2Y5ZGQ0ZDVjY2MxNGU5YmMyMGI1YTNmY2YxZWUwYmRjOWY3NDMzYzRjNjkyMTkzIiwiY29uZmlybWVkIjp0cnVlfSwiW1wiUHJvcGVydGllc0Zvcm1cIixcImxheW91dDpleGFtcGxlXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9wZXJ0aWVzRm9ybVwiLFwiZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiOWVkNzA4NzNjYjhlZjg2OGEwOGZhNjVkOGMyNmQxZjQxMzI5MTBkYjYzYmI4YTczMDc0OTcwNjQ2ODRhYjg2YSIsInNlbGVjdGVkIjoiOWVkNzA4NzNjYjhlZjg2OGEwOGZhNjVkOGMyNmQxZjQxMzI5MTBkYjYzYmI4YTczMDc0OTcwNjQ2ODRhYjg2YSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb3BlcnRpZXNGb3JtXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tc2lkZUVmZmVjdHNcIl0iOnsiZ2VuZXJhdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsInNlbGVjdGVkIjoiMDFiYTQ3MTljODBiNmZlOTExYjA5MWE3YzA1MTI0YjY0ZWVlY2U5NjRlMDljMDU4ZWY4Zjk4MDVkYWNhNTQ2YiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb3BlcnRpZXNGb3JtXCIsXCJmdW5jdGlvbi1mYWlsdXJlQmVoYXZpb3JcIl0iOnsiZ2VuZXJhdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsInNlbGVjdGVkIjoiYzJlYzNkMzQ5MWRhYzA4ZTI3OGIwYzA4OWUwMDgzNzYzMGNjMjIyZDc5ZWY2ZDM4NWMzZmUwOWRmZjMxM2MwMiIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb3BlcnRpZXNGb3JtXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZmFpbHVyZUJlaGF2aW9yXCJdIjp7ImdlbmVyYXRlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJzZWxlY3RlZCI6IjAxYmE0NzE5YzgwYjZmZTkxMWIwOTFhN2MwNTEyNGI2NGVlZWNlOTY0ZTA5YzA1OGVmOGY5ODA1ZGFjYTU0NmIiLCJjb25maXJtZWQiOnRydWV9LCJbXCJQcm9wZXJ0aWVzRm9ybVwiLFwiZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiMzU1OTdlOTNjMGQzOGY3YmMwYzlhZGM3ZThkMmY1ODQ5MDMyY2IyYTcyMjM0MzVlYjc1YTAzNDM5ZDJmZWIwZSIsInNlbGVjdGVkIjoiMzU1OTdlOTNjMGQzOGY3YmMwYzlhZGM3ZThkMmY1ODQ5MDMyY2IyYTcyMjM0MzVlYjc1YTAzNDM5ZDJmZWIwZSIsImNvbmZpcm1lZCI6dHJ1ZX0sIltcIlByb3BlcnRpZXNGb3JtXCIsXCJsYXlvdXQ6ZnVuY3Rpb24tZW52aXJvbm1lbnRcIl0iOnsiZ2VuZXJhdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsInNlbGVjdGVkIjoiOTdmYTI4MmE0NTk0NjA4ZmIwYzQ4ZWMwNzk3MmYyNWU2NGUwOWM4MWJhZWZkOWJlMTAxMjU5Y2YwMDQxN2M2ZiIsImNvbmZpcm1lZCI6dHJ1ZX19 -->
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
