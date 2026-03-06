import React, { useEffect, useState } from "react";

export default function UserModal( { open, mode, initialUser, onClose, onSubmit } ) {
    const [ name, setName ] = useState( "" );
    const [ category, setCategory ] = useState( "" );
    const [ description, setDescription ] = useState( "" );
    const [ price, setPrice ] = useState( "" );
    const [ count, setCount ] = useState( "" );

    useEffect( () => {
        if ( !open ) return;
        setName( initialUser?.name ?? "" );
        setCategory( initialUser?.category ?? "" );
        setDescription( initialUser?.description ?? "" );
        setPrice( initialUser?.price ?? "" );
        setCount( initialUser?.count ?? "" );
    }, [ open, initialUser ] );

    if ( !open ) return null;

    const title =
        mode === "edit"
            ? "Редактирование товара"
            : "Создание товара";

    const handleSubmit = ( e ) => {
        e.preventDefault();

        const trimmed = name.trim();
        const parsedPrice = Number( price );
        const parsedCount = Number( count );
        const parsedCategory = category.trim();
        const parsedDescription = description.trim();
        

        if ( !trimmed ) {
            alert( "Введите название" );
            return;
        }
        if ( !parsedCategory ) {
            alert( "Введите категорию" );
            return;
        }
        if ( !parsedDescription ) {
            alert( "Введите описание" );
            return;
        }
        if ( !Number.isFinite( parsedPrice ) || parsedPrice < 0 ) {
            alert( "Введите корректную цену (положительное число)" );
            return;
        }
        if ( !Number.isFinite( parsedCount ) || parsedCount < 0 ) {
            alert( "Введите корректное количество (положительное число)" );
            return;
        }
        console.log("initialUser:", initialUser);
        console.log("id:", initialUser?.id);
        onSubmit( {
            id: initialUser?.id,
            name: trimmed,
            category: parsedCategory,
            description: parsedDescription,
            price: parsedPrice,
            count: parsedCount
        } );
    };

    return (
        <div className="backdrop" onMouseDown={ onClose }>
            <div
                className="modal"
                onMouseDown={ ( e ) => e.stopPropagation() }
                role="dialog"
                aria-modal="true"
            >
                <div className="modal__header">
                    <div className="modal__title">{ title }</div>
                    <button
                        className="iconBtn"
                        onClick={ onClose }
                        aria-label="Закрыть"
                    >
                        ✕
                    </button>
                </div>

                <form className="form" onSubmit={ handleSubmit }>
                    <label className="label">
                        Название
                        <input
                            className="input"
                            value={ name }
                            onChange={ ( e ) => setName( e.target.value ) }
                            placeholder="Например, Брелок с камнем"
                            autoFocus
                        />
                    </label>

                    <label className="label">
                        Категория
                        <input
                            className="input"
                            value={ category }
                            onChange={ ( e ) => setCategory( e.target.value ) }
                            placeholder="Например, Фрукты"
                        />
                    </label>
                    <label className="label">
                        Описание
                        <input
                            className="input"
                            value={ description }
                            onChange={ ( e ) => setDescription( e.target.value ) }
                            placeholder="Например, Очень крутой брелок с натуральным камнем"
                        />
                    </label>
                    <label className="label">
                        Цена
                        <input
                            className="input"
                            value={ price }
                            onChange={ ( e ) => setPrice( e.target.value ) }
                            placeholder="Например, 100"
                            inputMode="numeric"
                        />
                    </label>
                    <label className="label">
                        Количество на складе
                        <input
                            className="input"
                            value={ count }
                            onChange={ ( e ) => setCount( e.target.value ) }
                            placeholder="Например, 10"
                            inputMode="numeric"
                        />
                    </label>

                    <div className="modal__footer">
                        <button type="button" className="btn" onClick={ onClose }>
                            Отмена
                        </button>
                        <button type="submit" className="btn btn--primary">
                            { mode === "edit" ? "Сохранить" : "Создать" }
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}