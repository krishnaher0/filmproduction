public with sharing class IdeaController {

    @AuraEnabled
    public static String createIdea(

        String title,
        String synopsis,
        String genre,
        Decimal budget

    ) {

        Idea__c idea = new Idea__c(

            Idea_Title__c = title,
            Synopsis__c = synopsis,
            Genre__c = genre,
            Estimated_Budget__c = budget,
            Status__c = 'Submitted'
        );

        insert idea;

        return idea.Id;
    }
}