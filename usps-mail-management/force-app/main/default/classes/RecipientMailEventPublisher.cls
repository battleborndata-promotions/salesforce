public with sharing class RecipientMailEventPublisher {

    public class PublicationException extends Exception {}

    public static void publish(
        List<recipient__c> recipients
    ) {
        if (recipients == null || recipients.isEmpty()) {
            return;
        }

        List<Mail_Status__e> events =
            new List<Mail_Status__e>();

        for (recipient__c recipient : recipients) {

            events.add(new Mail_Status__e(
                Lookup_Identifier__c =
                    recipient.Lookup_o__c,

                Has_Mail__c =
                    recipient.Has_Mail__c
            ));
        }

        List<Database.SaveResult> results =
            EventBus.publish(events);

        for (Database.SaveResult result : results) {
            if (!result.isSuccess()) {
                throw new PublicationException(
                    'Unable to queue mail status event.'
                );
            }
        }
    }
}