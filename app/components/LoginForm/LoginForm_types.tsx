export type FormInput = {
    
    email: string;
    password: string;

};

export interface IFormProps {
    /*
        type: string;
    */
    onSubmit: (data: FormInput) => void;
}

 