export type FormInput = {
    
    name: string;
    email: string;
    password: string;

};

export interface IFormProps {
    /*
        type: string;
    */
    onSubmit: (data: FormInput) => void;
}

 