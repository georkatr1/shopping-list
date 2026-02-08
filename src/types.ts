export type ButtonProps = {
    onClick?: () => void;
    disabled?: boolean;
    label?: string;
    addClasses?: string;
}
export type ShoppingListProps = {
    id: number;
    text: string;
    completed: boolean;
}
export type ShoppingFormProps = {
    addShopping: (shopping: string) => void;
    inputRef: React.RefObject<HTMLInputElement | null>;
}
export type ListProps = {
    list: ShoppingListProps[]
}
export type IconButtonProps = {
    onClick?: () => void;
    disabled?: boolean;
    icon: React.ReactNode;
    addClasses?: string;
}

