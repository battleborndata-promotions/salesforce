trigger RecipientIdentifierTrigger on recipient__c (
    before insert,
    after insert,
    after update
) {
    if (Trigger.isBefore && Trigger.isInsert) {
        RecipientTriggerHandler.beforeInsert(Trigger.new);
    }
    else if (Trigger.isAfter && Trigger.isInsert) {
        RecipientTriggerHandler.afterInsert(Trigger.new);
    }
    else if (Trigger.isAfter && Trigger.isUpdate) {
        RecipientTriggerHandler.afterUpdate(
            Trigger.new,
            Trigger.oldMap
        );
    }
}