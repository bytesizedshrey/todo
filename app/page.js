"use client";
import React, { useState } from "react";

const page = () => {
  const [title, settitle] = useState("");
  const [desc, setdesc] = useState("");

  const submitHandler=(e)=>{
    e.preventDefault()
  }

  return (
    <>
      <h1 className="bg-black text-amber-50 p-5 text-5xl font-bold text-center">
        ToDo List
      </h1>

      <form onSubmit={submitHandler}>
        <input
          type="text"
          className="2xl border-zinc-900 border-2 m-5 px-4 py-2"
          placeholder="enter task here"
          value={title}
          onChange={(e)=>{
            settitle(e.target.value)
          }}
        />
        <input
          type="text"
          className="2xl border-zinc-900 border-2 m-5 px-4 py-2"
          placeholder="enter description here"
          value={desc}
          onChange={(e)=>{
            setdesc(e.target.value)
          }}
        />

        <button className="bg-black text-amber-50 font-extrabold px-2 py-1.5 rounded m-5">
          Add Task
        </button>
      </form>
    </>
  );
};

export default page;
