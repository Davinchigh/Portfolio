/**
 * Public entry for the two Flowline demo workflows and the trained classifier model.
 * The support and invoice graphs live in their own files so a change to one cannot
 * accidentally edit the other.
 */

export { supportTriage } from "./support-triage"
export { invoiceIntake } from "./invoice-intake"
export { classifierModel } from "./support-triage"
