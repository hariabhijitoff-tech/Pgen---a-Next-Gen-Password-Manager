import React from 'react'
import { useRef, useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {

    const ref = useRef()
    const passwordRef = useRef()

    const [form, setform] = useState({ url: "", Username: "", Password: "" })
    const [passwordsArray, setpasswordsArray] = useState([])

    const getPasswords = async () => {
        let req = await fetch("http://localhost:3000/")
        const passwords = await req.json()
        console.log(passwords);
        setpasswordsArray(passwords);
    }


    useEffect(() => {
        getPasswords();
    }, [])




    const showPassword = () => {
        if (ref.current.src.includes("src/assets/eye.svg")) {
            ref.current.src = "src/assets/eyecross.svg"
            passwordRef.current.type = "text"
        }
        else {
            ref.current.src = "src/assets/eye.svg"
            passwordRef.current.type = "password"
        }

    }

    const savePassword = async () => {
        if (form.url.length !== 0 && form.Username.length !== 0 && form.Password.length !== 0) {

            await fetch("http://localhost:3000/", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id: form.id })
            })

            setpasswordsArray([...passwordsArray, { ...form, id: uuidv4() }])
            await fetch("http://localhost:3000/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...form, id: uuidv4() })
            })

            setform({ url: "", Username: "", Password: "" })
        }
    }

    const editPassword = (id) => {
        const toEdit = passwordsArray.find(item => item.id === id)
        setform({ url: toEdit.url, Username: toEdit.Username, Password: toEdit.Password, id: id })
        const updated = passwordsArray.filter(item => item.id !== id)
        setpasswordsArray(updated)
        // localStorage.setItem("passwords", JSON.stringify(updated))
    }

    const deletePassword = async (id) => {
        const updated = passwordsArray.filter(item => item.id !== id)
        setpasswordsArray(updated)

            let res = await fetch("http://localhost:3000/", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id })
            })
    }


    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    const copyText = (text) => {
        navigator.clipboard.writeText(text)
        toast.success('Copied to clipboard!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light"
        });
    }

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
            {/* Same as */}
            <ToastContainer />
            <div className="manager bg-purple-50 w-full min-h-screen pt-14">
                <div className="main w-[80%] md:w-[50%] h-auto mx-auto flex flex-col items-center">
                    <div className="logo">
                        <h1 className='text-4xl font-bold text-center text-fuchsia-950'>
                            <span className='text-purple-900'>&lt;</span>
                            Pgen
                            <span className='text-purple-900'>/&gt;</span>
                        </h1>
                        <span className='text-purple-900'>Your safest password managear</span>
                    </div>
                    <div className="inputs w-full flex flex-col gap-4 px-2 py-4">
                        <input onChange={handleChange} value={form.url} className='border-2 border-purple-400 bg-purple-50 rounded-3xl px-5 py-2 focus:outline-none' placeholder='Enter Url' type="url" name="url" id="url" />
                        <div className="user w-full flex flex-col md:flex-row justify-between gap-4">
                            <input onChange={handleChange} value={form.Username} className='border-2 border-purple-400 bg-purple-50 rounded-3xl px-5 py-2 focus:outline-none grow-1' placeholder='Username' type="text" name="Username" id="Username" />
                            <div className="relative flex">
                                <input ref={passwordRef} onChange={handleChange} value={form.Password} className='border-2 border-purple-400 bg-purple-50 rounded-3xl px-5 pr-12 py-2 focus:outline-none w-[100%]' placeholder='password' type="password" name="Password" id="Password" />
                                <span className="show absolute right-4 top-3 cursor-pointer" onClick={showPassword}>
                                    <img ref={ref} src="src/assets/eye.svg" alt="" />
                                </span>
                            </div>
                        </div>
                    </div>
                    <button onClick={savePassword} className='bg-purple-600 py-2 px-8 rounded-3xl flex justify-center items-center gap-3 text-purple-50 hover:cursor-pointer hover:scale-95 transition-all ease-in hover:bg-purple-800'><div><lord-icon
                        src="https://cdn.lordicon.com/tsrgicte.json"
                        trigger="hover"
                        stroke="bold"
                        colors="primary:#ffffff,secondary:#c69cf4"
                        style={{ "width": "28px", "height": "28px", "paddingTop": "3px" }}
                    >
                    </lord-icon></div><span>Save Password</span></button>

                </div>
                <div className="passwordslist container w-[90%] 2xl:w-[80%] mx-auto mt-10 pb-10 flex flex-col items-center overflow-x-auto">
                    <h2 className='font-bold text-2xl py-4 w-full flex justify-center text-purple-800'>Your passwords</h2>
                    {passwordsArray.length === 0 && <div className=''>No passwords to show</div>}
                    {passwordsArray.length != 0 && <table className="table-auto m-auto rounded-md overflow-hidden">
                        <thead className='bg-purple-800 text-white'>
                            <tr>
                                <th className='py-2'>Site</th>
                                <th className='py-2'>Username</th>
                                <th className='py-2'>Password</th>
                                <th className='py-2'>Actions</th>
                            </tr>
                        </thead>
                        <tbody className='bg-purple-100'>
                            {passwordsArray.map((item, index) => {
                                return <tr key={index}>
                                    <td className='overflow-hidden py-2 px-6 border border-white text-center'><div className='flex items-center justify-center'><a href={item.url} target="_blank" rel="noopener noreferrer">{item.url}</a>
                                        <div className='lordcopy cursor-pointer' onClick={() => { copyText(item.url) }}><lord-icon
                                            src="https://cdn.lordicon.com/hmpomorl.json"
                                            trigger="hover"
                                            stroke="bold"
                                            colors="primary:#121331,secondary:#c69cf4"
                                            style={{ "width": "22px", "height": "22px", "paddingTop": "3px", "paddingLeft": "6px" }}>
                                        </lord-icon></div></div></td>
                                    <td className='overflow-hidden py-2 px-6 border border-white text-center'><div className='flex items-center justify-center'><span>{item.Username}</span>
                                        <div className='lordcopy cursor-pointer' onClick={() => { copyText(item.Username) }}><lord-icon
                                            src="https://cdn.lordicon.com/hmpomorl.json"
                                            trigger="hover"
                                            stroke="bold"
                                            colors="primary:#121331,secondary:#c69cf4"
                                            style={{ "width": "22px", "height": "22px", "paddingTop": "3px", "paddingLeft": "6px" }}>
                                        </lord-icon></div></div></td>
                                    <td className='overflow-hidden py-2 px-6 border border-white text-center'><div className='flex items-center justify-center'><span>{"*".repeat(item.Password.length)}</span>
                                        <div className='lordcopy cursor-pointer' onClick={() => { copyText(item.Password) }}><lord-icon
                                            src="https://cdn.lordicon.com/hmpomorl.json"
                                            trigger="hover"
                                            stroke="bold"
                                            colors="primary:#121331,secondary:#c69cf4"
                                            style={{ "width": "22px", "height": "22px", "paddingTop": "3px", "paddingLeft": "6px" }}>
                                        </lord-icon></div></div></td>
                                    <td className='overflow-hidden py-2 px-6 border border-white text-center flex justify-center items-center gap-3'>
                                        <span className='lordedit cursor-pointer' onClick={() => { editPassword(item.id) }}><lord-icon
                                            src="https://cdn.lordicon.com/exymduqj.json"
                                            trigger="hover"
                                            stroke="bold"
                                            colors="primary:#121331,secondary:#c69cf4"
                                            style={{ "width": "22px", "height": "22px", "paddingTop": "3px", "paddingLeft": "6px" }}>
                                        </lord-icon></span>
                                        <span className="lorddelete cursor-pointer" onClick={() => { deletePassword(item.id) }}><lord-icon
                                            src="https://cdn.lordicon.com/jzinekkv.json"
                                            trigger="hover"
                                            stroke="bold"
                                            colors="primary:#121331,secondary:#c69cf4"
                                            style={{ "width": "22px", "height": "22px", "paddingTop": "3px", "paddingLeft": "6px" }}>
                                        </lord-icon></span>
                                    </td>
                                </tr>
                            })}
                        </tbody>
                    </table>}
                </div>
            </div>
        </>
    )
}

export default Manager
