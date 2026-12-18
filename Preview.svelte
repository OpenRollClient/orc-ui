<script>
  import {
    UIBadge,
    UIChip,
    UIKbd,
    UIPanel,
    UINotice,
    UIHeading,
    UIHolder,
    UIToolbar,
    UIWindowHeader,
    UIWindowContent,
    UIWindowFooter,
    UILabel,
    UIList,
    UIListItem,
    UIInput,
    UINumber,
    UISlider,
    UIToggle,
    UICheck,
    UITextarea,
    UIDropdown,
    UIDisclosure,
    UIMeter,
    UIStat,
    UISwatch,
    UIIconButton,
    UIStepper,
    UIButton,
    UIVisualRoot,
    ORCard,
    UIWindow,
    UITooltip,
    UIDialog,
  } from "@openrollclient/ui";
  let { item, props = $bindable(), caption } = $props();
</script>

{#if item.name === "UIButton"}<UIButton {...props}>{caption}</UIButton>{/if}
{#if item.name === "UIIconButton"}<UIIconButton {...props}>
    {caption}
  </UIIconButton>{/if}
{#if item.name === "UITooltip"}<UITooltip {...props}>
    {#snippet children(id)}<UIButton describedBy={id}>Save</UIButton>{/snippet}
  </UITooltip>{/if}
{#if item.name === "ORCard"}<ORCard {...props}>{caption}</ORCard>{/if}
{#if item.name === "UIWindow"}<UIWindow {...props}>{caption}</UIWindow>{/if}
{#if item.name === "UIDialog"}<UIDialog {...props}>{caption}</UIDialog>{/if}
{#if item.name === "UIPanel"}<UIPanel {...props}>{caption}</UIPanel>{/if}
{#if item.name === "UIDisclosure"}<UIDisclosure
    {...props}
    bind:open={props.open}
  >
    {caption}
  </UIDisclosure>{/if}
{#if item.name === "UINotice"}<UINotice {...props}>{caption}</UINotice>{/if}
{#if item.name === "UIInput"}<UIInput {...props} bind:value={props.value}
  ></UIInput>{/if}
{#if item.name === "UINumber"}<UINumber {...props} bind:value={props.value}
  ></UINumber>{/if}
{#if item.name === "UISlider"}<UISlider {...props} bind:value={props.value}
  ></UISlider>{/if}
{#if item.name === "UIToggle"}<UIToggle {...props} bind:checked={props.checked}
  ></UIToggle>{/if}
{#if item.name === "UICheck"}<UICheck {...props} bind:checked={props.checked}
  ></UICheck>{/if}
{#if item.name === "UITextarea"}<UITextarea {...props} bind:value={props.value}
  ></UITextarea>{/if}
{#if item.name === "UIDropdown"}<UIDropdown {...props} bind:value={props.value}
  ></UIDropdown>{/if}
{#if item.name === "UISwatch"}<UISwatch {...props} bind:value={props.value}
  ></UISwatch>{/if}
{#if item.name === "UIStepper"}<UIStepper {...props} bind:value={props.value}
  ></UIStepper>{/if}
{#if item.name === "UIBadge"}<UIBadge {...props}>{caption}</UIBadge>{/if}
{#if item.name === "UIChip"}<UIChip {...props}>{caption}</UIChip>{/if}
{#if item.name === "UIKbd"}<UIKbd {...props} />{/if}
{#if item.name === "UIMeter"}<UIMeter {...props}></UIMeter>{/if}
{#if item.name === "UIStat"}<UIStat {...props}></UIStat>{/if}
{#if item.name === "UIHolder"}<UIHolder {...props}>
    <UIBadge>North</UIBadge><UIChip>Trail</UIChip>
  </UIHolder>{/if}
{#if item.name === "UIToolbar"}<UIToolbar {...props}>
    <UIButton>Save</UIButton><UIButton intent={1}>Cancel</UIButton>
  </UIToolbar>{/if}
{#if item.name === "UIHeading"}<UIHeading {...props}>{caption}</UIHeading>{/if}
{#if item.name === "UILabel"}<UILabel {...props}>{caption}</UILabel>{/if}
{#if item.name === "UIList"}<UIList {...props}>
    <UIListItem>North</UIListItem><UIListItem>South</UIListItem>
  </UIList>{/if}
{#if item.name === "UIListItem"}<ul>
    <UIListItem {...props}>{caption}</UIListItem>
  </ul>{/if}
{#if item.name === "UIWindowHeader"}<UIWindowHeader {...props}>
    {caption}
  </UIWindowHeader>{/if}
{#if item.name === "UIWindowContent"}<UIWindowContent {...props}>
    {caption}
  </UIWindowContent>{/if}
{#if item.name === "UIWindowFooter"}<UIWindowFooter {...props}>
    {caption}
  </UIWindowFooter>{/if}
{#if item.name === "UIVisualRoot"}<UIVisualRoot {...props}>
    {caption}
  </UIVisualRoot>{/if}
