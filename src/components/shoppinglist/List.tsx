import type {ListProps} from "../../types.ts";
import IconButton from "../ui/IconButton.tsx";
import {Pencil, Square, SquareCheck, Trash2} from "lucide-react";


const List = ({list}:ListProps) => {

    return (
        <>
            <ul className="space-y-2">
                { list.map(list =>(
                    <li key={list.id} className={'flex items-center justify-between bg-gray-100 p-2 rounded $ {list.completed ? "opacity-68 line-through" :"" }'}
                    >


                        <div className="flex items-centergap-2 flex-1">
                            {/*<button className="text-green-500" onClick={() => {}}>*/}
                            {/*    {list.completed ? <SquareCheck size={18} /> : <Square size={18}/>}*/}
                            {/*</button>*/}
                            <IconButton icon={list.completed ? <SquareCheck size={18} /> : <Square size={18}/>}
                                        onClick={() => {}}
                                        addClasses="text-green-500"

                            />
                            <span>{list.text}</span>
                        </div>
                        <div className="flex gap-2">
                            <IconButton icon={<Pencil size={18} />}
                                        onClick={() => {}}
                                        addClasses="text-cf-gray"

                            />
                            <IconButton icon={<Trash2 size={18} />}
                                        onClick={() => {}}
                                        addClasses="text-cf-dark-red"
                            />
                        </div>
                    </li>
                ))
                }
            </ul>
        </>
    )

}
export default List;