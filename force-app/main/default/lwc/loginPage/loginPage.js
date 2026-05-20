import { LightningElement } from 'lwc';

import loginUser from '@salesforce/apex/LoginController.loginUser';

import { NavigationMixin } from 'lightning/navigation';

export default class LoginPage extends NavigationMixin(LightningElement) {

    email;
    password;

    handleEmail(event) {
        this.email = event.target.value;
    }

    handlePassword(event) {
        this.password = event.target.value;
    }

   handleLogin() {
    console.log('clicked');

    loginUser({
        email: this.email,
        password: this.password
    })

    .then(result => {

        if(result) {

            alert('Login Successful');

            this[NavigationMixin.Navigate]({
                type: 'standard__navItemPage',
                attributes: {
                    apiName: 'Talent_Home_Page'
                }
            });

        } else {

            alert('Invalid Login');

        }

    })

    .catch(error => {

        console.error(error);
        alert('Error Occurred');

    });
}
}