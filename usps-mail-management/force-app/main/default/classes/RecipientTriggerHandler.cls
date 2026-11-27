public with sharing class RecipientTriggerHandler {

    // Generate UUIDs before inserting recipients
    public static void beforeInsert(
        List<recipient__c> recipients
    ) {
        for (recipient__c recipient : recipients) {
            recipient.Lookup_o__c =
                System.UUID.randomUUID().toString();
        }
    }

    // Publish initial status for new recipients
    public static void afterInsert(
        List<recipient__c> recipients
    ) {
        RecipientMailEventPublisher.publish(recipients);
    }

    // Publish only when mail availability changes
    public static void afterUpdate(
        List<recipient__c> recipients,
        Map<Id, recipient__c> oldRecords
    ) {
        List<recipient__c> changedRecipients =
            new List<recipient__c>();

        for (recipient__c recipient : recipients) {

            recipient__c previous =
                oldRecords.get(recipient.Id);

            if (recipient.Has_Mail__c !=
                previous.Has_Mail__c) {

                changedRecipients.add(recipient);
            }
        }

        RecipientMailEventPublisher.publish(
            changedRecipients
        );
    }
}