import { LightningElement } from 'lwc';

import createAudition from '@salesforce/apex/AuditionController.createAudition';

export default class AuditionForm extends LightningElement {

    fullName;
    email;
    role;

    dummyRecordId = '001000000000001AAA';

    handleName(event) {
        this.fullName = event.target.value;
    }

    handleEmail(event) {
        this.email = event.target.value;
    }

    handleRole(event) {
        this.role = event.target.value;
    }

    submitAudition() {

        createAudition({

            fullName: this.fullName,
            email: this.email,
            role: this.role
        })

        .then(result => {

            alert('Audition Applied Successfully');

            console.log(result);

        })

        .catch(error => {

            console.error(error);

            alert('Error Applying');

        });
    }
}