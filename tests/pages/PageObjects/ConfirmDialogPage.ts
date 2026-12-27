import { BasePage } from "./BasePage";

export class ConfirmDialogPage extends BasePage {
  confirmDialog = async () => {
    this.page.once("dialog", (dialog) => dialog.accept());
  };
}
