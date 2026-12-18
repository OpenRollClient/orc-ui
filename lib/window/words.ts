type ILocalizedEntry = Record<'en'|'es'|'fr'|'de'|'zh'|'jp',string>

export const UI_WINDOW_CLOSE: ILocalizedEntry = { en: 'Close', es: 'Cerrar', de: 'Schließen', fr: 'Fermer', zh: '关闭', jp: '閉じる' }
export const UI_WINDOW_POPOUT: ILocalizedEntry = {
  en: 'Open in popup',
  es: 'Abrir en ventana externa',
  de: 'In externem Fenster öffnen',
  fr: 'Ouvrir dans une fenêtre externe',
  zh: '在弹出窗口中打开',
  jp: '別ウィンドウで開く',
}
export const UI_WINDOW_POPUP_BLOCKED: ILocalizedEntry = {
  en: 'Allow popups to move this window out of the game.',
  es: 'Permite ventanas emergentes para sacar esta ventana del juego.',
  de: 'Erlaube Popups, um dieses Fenster aus dem Spiel zu lösen.',
  fr: 'Autorisez les fenêtres externes pour détacher cette fenêtre du jeu.',
  zh: '请允许弹出窗口，以将此窗口移出游戏。',
  jp: 'ゲームの外に出すにはポップアップを許可してください。',
}
export const UI_WINDOW_POPUP_KEPT: ILocalizedEntry = {
  en: 'This window stays open because it changed or the popup was not ready.',
  es: 'Esta ventana sigue abierta porque cambió o la ventana externa no estaba lista.',
  de: 'Dieses Fenster bleibt offen, weil es geändert wurde oder das Popup noch nicht bereit war.',
  fr: 'Cette fenêtre reste ouverte car elle a changé ou la fenêtre externe n’était pas prête.',
  zh: '此窗口已更改或弹出窗口尚未就绪，因此保留此窗口。',
  jp: '内容が変更されたか別ウィンドウの準備ができていないため、このウィンドウを保持します。',
}
export const UI_WINDOW_RESET: ILocalizedEntry = {
  en: 'Reset position and size',
  es: 'Restablecer posición y tamaño',
  de: 'Position und Größe zurücksetzen',
  fr: 'Réinitialiser la position et la taille',
  zh: '重置位置和大小',
  jp: '位置とサイズをリセット',
}
export const UI_WINDOW_MINIMIZE: ILocalizedEntry = { en: 'Minimize', es: 'Minimizar', de: 'Minimieren', fr: 'Réduire', zh: '最小化', jp: '最小化' }
export const UI_WINDOW_MAXIMIZE: ILocalizedEntry = {
  en: 'Maximize',
  es: 'Maximizar',
  de: 'Maximieren',
  fr: 'Agrandir',
  zh: '最大化',
  jp: '最大化',
}

export const UI_WINDOW_RESTORE: ILocalizedEntry = {
  en: 'Restore window size',
  es: 'Restaurar tamaño de ventana',
  de: 'Fenstergröße wiederherstellen',
  fr: 'Rétablir la taille de la fenêtre',
  zh: '还原窗口大小',
  jp: 'ウィンドウのサイズを戻す',
}
export const UI_WINDOW_COLLAPSE: ILocalizedEntry = { en: 'Collapse', es: 'Plegar', de: 'Einklappen', fr: 'Replier', zh: '折叠', jp: '折りたたむ' }
export const UI_WINDOW_EXPAND: ILocalizedEntry = { en: 'Expand', es: 'Desplegar', de: 'Ausklappen', fr: 'Déplier', zh: '展开', jp: '展開する' }
