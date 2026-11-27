import { LightningElement, wire } from 'lwc';
import {
    getRecord,
    getFieldValue,
    updateRecord
} from 'lightning/uiRecordApi';

import Toast from 'lightning/toast';

import NAME_FIELD from '@salesforce/schema/recipient__c.Name';
import MAIL_FIELD from '@salesforce/schema/recipient__c.has_mail__c';
import ID_FIELD from '@salesforce/schema/recipient__c.Id';

export default class ManageParcels extends LightningElement {

    selectedRecordId = null;
    isSaving = false;

    // Retrieve the selected recipient
    @wire(getRecord, {
        recordId: '$selectedRecordId',
        fields: [NAME_FIELD, MAIL_FIELD]
    })
    resident;

    // Ensure we are displaying the selected record
    get currentRecord() {
        const record = this.resident?.data;

        return record?.id === this.selectedRecordId
            ? record
            : null;
    }

    // Recipient's name
    get selectedRecipientName() {
        return this.currentRecord
            ? getFieldValue(this.currentRecord, NAME_FIELD)
            : '';
    }

    // Current Boolean value
    get hasMail() {
        return this.currentRecord
            ? getFieldValue(this.currentRecord, MAIL_FIELD) === true
            : false;
    }

    // Display-friendly status
    get mailStatusText() {
        if (this.resident?.error) {
            return 'Unable to load mail status';
        }

        if (!this.currentRecord) {
            return 'Loading...';
        }

        return this.hasMail
            ? 'Mail available'
            : 'No mail available';
    }

    // Button states
    get disableReceived() {
        return this.isSaving ||
            !this.currentRecord ||
            this.hasMail;
    }

    get disableCollected() {
        return this.isSaving ||
            !this.currentRecord ||
            !this.hasMail;
    }

    // Recipient selected from search
    handleRecipientChange(event) {
        this.selectedRecordId =
            event.detail.recordId || null;
    }

    // Mail arrived
    handleMailReceived() {
        return this.updateMailStatus(true);
    }

    // Mail collected
    handleMailCollected() {
        return this.updateMailStatus(false);
    }

    // Save the Boolean to Salesforce
    async updateMailStatus(status) {
        if (this.isSaving || !this.currentRecord) {
            return;
        }

        this.isSaving = true;

        const recordId = this.selectedRecordId;

        const fields = {
            [ID_FIELD.fieldApiName]: recordId,
            [MAIL_FIELD.fieldApiName]: status
        };

        try {
            await updateRecord({ fields });

            Toast.show({
                label: 'Mail Status Updated',
                message: status
                    ? 'Mail marked as received.'
                    : 'Mail marked as collected.',
                variant: 'success'
            }, this);

        } catch (error) {
            Toast.show({
                label: 'Update Failed',
                message: 'Unable to update mail status.',
                variant: 'error'
            }, this);

        } finally {
            this.isSaving = false;
        }
    }
}