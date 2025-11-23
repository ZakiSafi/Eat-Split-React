import { useState } from "react";
const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];
console.log(initialFriends);

export default function App() {
  const [showForm, setShowForm] = useState(false);
  const [friends, setFriends] = useState(initialFriends);
  const [selectFriend, setSelectFriend] = useState(null);
  function onSplitBill(value) {
    setFriends((friends) =>
      friends.map((friend) =>
        friend.id === selectFriend.id
          ? { ...friend, balance: friend.balance + value }
          : friend
      )
    );
    setSelectFriend(null);
  }

  function handleShowForm() {
    setShowForm((show) => !show);
    setSelectFriend(null);
  }

  function handleSelectFriend(friend) {
    setSelectFriend((cur) => (cur?.id === friend.id ? null : friend));
    setShowForm(false);
  }
  return (
    <div className="app">
      <div className="sidebar">
        <FriendList
          friends={friends}
          onSelection={handleSelectFriend}
          selectFriend={selectFriend}
        />
        {showForm && (
          <FormAddFriend
            onSetFriends={setFriends}
            onSetShowform={setShowForm}
          />
        )}

        <Button className="font-bold" onClick={handleShowForm}>
          {showForm ? "Close" : "Add friend"}
        </Button>
      </div>
      {selectFriend && (
        <FormSplitBill
          key={selectFriend.id}
          selectFriend={selectFriend}
          onSplitBill={onSplitBill}
        />
      )}
    </div>
  );
}

function FriendList({ friends, onSelection, selectFriend }) {
  const friendslist = friends;
  return (
    <ul>
      {friendslist.map((friend) => (
        <Friend
          key={friend.id}
          friend={friend}
          onSelection={onSelection}
          selectFriend={selectFriend}
        />
      ))}
    </ul>
  );
}

function Friend({ friend, onSelection, selectFriend }) {
  const isSelected = selectFriend?.id === friend.id;
  return (
    <li className={isSelected ? "selected" : ""}>
      <img src={friend.image} alt={friend.name} />

      <h3 className="text-[16px] font-semibold">{friend.name}</h3>

      {friend.balance < 0 && (
        <p className="red font-semibold">
          You owe {friend.name} ${Math.abs(friend.balance)}
        </p>
      )}

      {friend.balance > 0 && (
        <p className="green font-semibold">
          {friend.name} owes you ${Math.abs(friend.balance)}
        </p>
      )}

      {friend.balance == 0 && (
        <p className=" font-semibold"> You and {friend.name} are even</p>
      )}

      <Button onClick={() => onSelection(friend)}>
        {isSelected ? "Close" : "Select"}
      </Button>
    </li>
  );
}

function Button({ children, onClick }) {
  return (
    <button className="button" onClick={onClick}>
      {children}
    </button>
  );
}

function FormAddFriend({ onSetFriends, onSetShowform }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState("https://i.pravatar.cc/48");
  // keep all friends in an array

  function handleAddFriend(e) {
    e.preventDefault(); // stop page refresh
    if (!name || !image) return;
    const id = crypto.randomUUID();
    const newFriend = {
      id: id,
      name,
      image:
        `${image}?u=${id}` ||
        `https://i.pravatar.cc/48?u=${crypto.randomUUID()}`,
      balance: 0,
    };

    onSetFriends((prev) => [...prev, newFriend]); // add to array
    onSetShowform(false);
    setName("");
    setImage("https://i.pravatar.cc/48");
  }

  return (
    <form className="form-add-friend" onSubmit={handleAddFriend}>
      <label>🧑‍🤝‍🧑 Friend Name</label>
      <input
        type="text"
        onChange={(e) => setName(e.target.value)}
        value={name}
      />

      <label>🖼️ Image URL</label>
      <input
        type="text"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />

      <Button>Add</Button>
    </form>
  );
}

function FormSplitBill({ selectFriend, onSplitBill }) {
  const [bill, setBill] = useState("");
  const [paidByUser, setPaidByUser] = useState("");
  const [whoIsPaying, setWhoIsPaying] = useState("you");
  const paidByFriend = bill ? bill - paidByUser : "";
  function handleSubmit(e) {
    e.preventDefault();
    if (!bill || !paidByUser) return;

    onSplitBill(whoIsPaying === "you" ? paidByFriend : -paidByUser);

    // console.log(bill, paidByUser, paidByFriend, whoIsPaying);
  }
  return (
    <form className="form-split-bill" onSubmit={handleSubmit}>
      <h2 className="font-semibold">Split Bill with {selectFriend.name}</h2>
      <label>💰Bill value</label>
      <input
        type="number"
        value={bill}
        onChange={(e) => setBill(e.target.value)}
      />

      <label> 🙍Your expense</label>
      <input
        type="number"
        value={paidByUser}
        onChange={(e) =>
          setPaidByUser(e.target.value > bill ? paidByUser : e.target.value)
        }
      />

      <label>🧑‍🤝‍🧑{selectFriend.name} expense</label>
      <input type="text" value={paidByFriend} disabled />

      <label> 🤑 Who is paying the bill</label>
      <select
        type="text"
        value={whoIsPaying}
        onChange={(e) => setWhoIsPaying(e.target.value)}
      >
        <option value="you">You</option>
        <option value="friend">{selectFriend.name}</option>
      </select>

      <Button>Split Bill</Button>
    </form>
  );
}
