import { LightningElement } from 'lwc';

import registerUser from '@salesforce/apex/RegisterController.registerUser';

export default class RegisterPage extends LightningElement {

    name;
    email;
    password;

    handleName(event) {
        this.name = event.target.value;
    }

    handleEmail(event) {
        this.email = event.target.value;
    }

    handlePassword(event) {
        this.password = event.target.value;
    }

    handleRegister() {

        registerUser({
            name: this.name,
            email: this.email
        })

        .then(result => {

            alert('Registration Successful');

            console.log(result);

        })

        .catch(error => {

            console.error(error);

            alert('Registration Failed');

        });
    }
}