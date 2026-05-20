public with sharing class LoginController {

    @AuraEnabled
    public static Boolean loginUser(
        String email,
        String password
    ) {

        List<Contact> contacts = [

            SELECT Id, Name, Email, Password__c
            FROM Contact
            WHERE Email = :email
            LIMIT 1
        ];

        if(contacts.isEmpty()) {
            return false;
        }

        Contact user = contacts[0];

        if(user.Password__c == password) {
            return true;
        }

        return false;
    }
}