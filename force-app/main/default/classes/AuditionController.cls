public with sharing class AuditionController {

    @AuraEnabled
    public static String createAudition(

        String auditionTitle,
        String email,
        String roleName

    ) {

        Audition__c audition = new Audition__c(

            Audition_Title__c = auditionTitle,
            Email__c = email,
            Role_Name__c = roleName,
            Status__c = 'Applied'
        );

        insert audition;

        return audition.Id;
    }
}