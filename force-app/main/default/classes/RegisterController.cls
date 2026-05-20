public with sharing class RegisterController {

    @AuraEnabled
    public static String registerUser(
        String name,
        String email
    ) {

        Contact con = new Contact(
            LastName = name,
            Email = email
        );

        insert con;

        return con.Id;
    }
}