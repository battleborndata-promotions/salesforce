import { LightningElement } from 'lwc';
import Toast from 'lightning/toast';

export default class EnrollRecipient extends LightningElement {

    isSaving = false;

    handleSubmit(event) {
        if (this.isSaving) {
            event.preventDefault();
            return;
        }

        this.isSaving = true;
    }

    handleSuccess() {
        this.isSaving = false;

        // Clear the enrollment form
        const fields = this.template.querySelectorAll(
            'lightning-input-field'
        );

        fields.forEach(field => field.reset());

        // Notify staff of successful enrollment
        Toast.show({
            label: 'Recipient Enrolled',
            message: 'The recipient was successfully registered.',
            variant: 'success'
        }, this);
    }

    handleError() {
        this.isSaving = false;
        // lightning-messages displays the Salesforce error.
    }
}