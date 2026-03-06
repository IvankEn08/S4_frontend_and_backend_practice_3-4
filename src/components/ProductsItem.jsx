import React from "react";
export default function UserItem({ user, onEdit, onDelete }) {
return (
    <div className="userRow">
        <div className="userMain">
            <div className="userId">#{user.id}</div>
            <div className="userName">{user.name}</div>
            <small>
                <div className="userDescription">{user.description}</div>
            </small>
            <small>
                Категория:
                <div className="userCategory">{user.category}</div>
            </small>
            <small>
                Цена:
                <div className="userPrice">{user.price} ₽</div>
            </small>
            <small>
                Остаток на складе:
                <div className="userCount">{user.count} шт.</div>
            </small>
        </div>
        <div className="userActions">
            <button className="btn" onClick={() => onEdit(user)}>
                Редактировать
            </button>
            <button className="btn btn--danger" onClick={() => onDelete(user.id)}>
                Удалить
            </button>
        </div>
    </div>
);
}
