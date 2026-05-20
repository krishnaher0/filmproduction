import { LightningElement } from 'lwc';

import createIdea from '@salesforce/apex/IdeaController.createIdea';

export default class IdeaForm extends LightningElement {

    title;
    synopsis;
    genre;
    budget;

    dummyRecordId = '001000000000001AAA';

    genreOptions = [
        { label: 'Action', value: 'Action' },
        { label: 'Horror', value: 'Horror' },
        { label: 'Comedy', value: 'Comedy' }
    ];

    handleTitle(event) {
        this.title = event.target.value;
    }

    handleSynopsis(event) {
        this.synopsis = event.target.value;
    }

    handleGenre(event) {
        this.genre = event.detail.value;
    }

    handleBudget(event) {
        this.budget = event.target.value;
    }

    submitIdea() {

        createIdea({

            title: this.title,
            synopsis: this.synopsis,
            genre: this.genre,
            budget: this.budget
        })

        .then(result => {

            alert('Idea Submitted Successfully');

            console.log(result);

        })

        .catch(error => {

            console.error(error);

            alert('Error Submitting Idea');

        });
    }
}