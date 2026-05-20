import { LightningElement } from 'lwc';

export default class HomePage extends LightningElement {

    isIdeaVisible = false;
    isAuditionVisible = false;

    showIdeaForm() {

        this.isIdeaVisible = true;
        this.isAuditionVisible = false;
    }

    showAuditionForm() {

        this.isAuditionVisible = true;
        this.isIdeaVisible = false;
    }
}