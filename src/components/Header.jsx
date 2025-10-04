
import { useNavigate } from "react-router-dom"

const Header = () => {
    const navigate = useNavigate();
    const handleSubmit = (e) => {
        e.preventDefault();
        
    }
    return (
        <>
            <section className="bg-[#3B82F6] dark:bg-gray-900 mt-5 mb-4 flex items-center p-[80px]">
                <div className="max-w-screen-xl px-4 mx-auto lg:px-12 w-full">
                    <div className="relative bg-white shadow-md dark:bg-gray-800 sm:rounded-lg mb-3">
                        <div className="flex flex-col items-center justify-between p-4 space-y-3 md:flex-row md:space-y-0 md:space-x-4">
                            <div className="w-full md:w-1/2">
                                <div className="flex align-items-center text-center gap-5">
                                    <button onClick={() => navigate("/")} className="text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700">Back To Home Page</button>
                                    <h1 className="text-2xl">Awesome Quiz Application</h1>
                                </div>
                            </div>

                        </div>
                    </div>
                    <form action="" onSubmit={handleSubmit}>
                        <div className="relative bg-white shadow-md dark:bg-gray-800 sm:rounded-lg mb-4">
                            <div className="flex flex-col items-center justify-between p-4 space-y-3 md:flex-row md:space-y-0 md:space-x-4">
                                <div className="w-full md:w-1/2">
                                    <div className="flex items-center text-center mb-4">
                                        <h1>1. What does HTML Stand for ?</h1>
                                    </div>
                                    <div className="flex items-center mb-2">
                                        <input type="radio" id="link-radio" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                                        <label htmlFor="link-radio" class="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Hyper Text Preprocessor</label>
                                    </div>
                                    <div className="flex items-center mb-2">
                                        <input type="radio" id="link-radio" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                                        <label htmlFor="link-radio" class="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Hyper Text Markup Language</label>
                                    </div>
                                    <div className="flex items-center mb-2">
                                        <input type="radio" id="link-radio" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                                        <label htmlFor="link-radio" class="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Hyper Text Multiple Language</label>
                                    </div>
                                    <div className="flex items-center mb-2">
                                        <input type="radio" id="link-radio" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                                        <label htmlFor="link-radio" class="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Hyper Tool Multi Language</label>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative bg-white shadow-md dark:bg-gray-800 sm:rounded-lg mb-4">
                            <div className="flex flex-col items-center justify-between p-4 space-y-3 md:flex-row md:space-y-0 md:space-x-4">
                                <div className="w-full md:w-1/2">
                                    <div className="flex items-center text-center mb-4">
                                        <h1>2. What does JSX Stand for ?</h1>
                                    </div>
                                    <div className="flex items-center mb-2">
                                        <input type="radio" id="link-radio" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                                        <label htmlFor="link-radio" class="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Java Script X</label>
                                    </div>
                                    <div className="flex items-center mb-2">
                                        <input type="radio" id="link-radio" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                                        <label htmlFor="link-radio" class="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">JavaScript XML</label>
                                    </div>
                                    <div className="flex items-center mb-2">
                                        <input type="radio" id="link-radio" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                                        <label htmlFor="link-radio" class="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Scripting Language</label>
                                    </div>
                                    <div className="flex items-center mb-2">
                                        <input type="radio" id="link-radio" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                                        <label htmlFor="link-radio" class="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">JavaScript Language</label>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative bg-white shadow-md dark:bg-gray-800 sm:rounded-lg mb-4">
                            <div className="flex flex-col items-center justify-between p-4 space-y-3 md:flex-row md:space-y-0 md:space-x-4">
                                <div className="w-full md:w-1/2">
                                    <div className="flex items-center text-center mb-4">
                                        <h1>3. What is Not a primitive Data Type</h1>
                                    </div>
                                    <div className="flex items-center mb-2">
                                        <input type="radio" id="link-radio" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                                        <label htmlFor="link-radio" class="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Object</label>
                                    </div>
                                    <div className="flex items-center mb-2">
                                        <input type="radio" id="link-radio" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                                        <label htmlFor="link-radio" class="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Array</label>
                                    </div>
                                    <div className="flex items-center mb-2">
                                        <input type="radio" id="link-radio" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                                        <label htmlFor="link-radio" class="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Number</label>
                                    </div>
                                    <div className="flex items-center mb-2">
                                        <input type="radio" id="link-radio" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                                        <label htmlFor="link-radio" class="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Boolean</label>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative bg-white shadow-md dark:bg-gray-800 sm:rounded-lg mb-4">
                            <div className="flex flex-col items-center justify-between p-4 space-y-3 md:flex-row md:space-y-0 md:space-x-4">
                                <div className="w-full md:w-1/2">
                                    <div className="flex items-center text-center mb-4">
                                        <h1>4. What does CSS Stand For ?</h1>
                                    </div>
                                    <div className="flex items-center mb-2">
                                        <input type="radio" id="link-radio" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                                        <label htmlFor="link-radio" class="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Cascading Style</label>
                                    </div>
                                    <div className="flex items-center mb-2">
                                        <input type="radio" id="link-radio" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                                        <label htmlFor="link-radio" class="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Style Sheet</label>
                                    </div>
                                    <div className="flex items-center mb-2">
                                        <input type="radio" id="link-radio" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                                        <label htmlFor="link-radio" class="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Cascading Style Sheet</label>
                                    </div>
                                    <div className="flex items-center mb-2">
                                        <input type="radio" id="link-radio" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                                        <label htmlFor="link-radio" class="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Style CSS</label>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative bg-white shadow-md dark:bg-gray-800 sm:rounded-lg mb-4">
                            <div className="flex flex-col items-center justify-between p-4 space-y-3 md:flex-row md:space-y-0 md:space-x-4">
                                <div className="w-full md:w-1/2">
                                    <div className="flex items-center text-center mb-4">
                                        <h1>5. What is Not a primitive Data Type</h1>
                                    </div>
                                    <div className="flex items-center mb-2">
                                        <input type="radio" id="link-radio" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                                        <label htmlFor="link-radio" class="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Object</label>
                                    </div>
                                    <div className="flex items-center mb-2">
                                        <input type="radio" id="link-radio" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                                        <label htmlFor="link-radio" class="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Array</label>
                                    </div>
                                    <div className="flex items-center mb-2">
                                        <input type="radio" id="link-radio" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                                        <label htmlFor="link-radio" class="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Number</label>
                                    </div>
                                    <div className="flex items-center mb-2">
                                        <input type="radio" id="link-radio" value="" className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                                        <label htmlFor="link-radio" class="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Boolean</label>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <button className="bg-success px-4 py-2 text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm">Submit</button>
                        </div>
                    </form>
                </div>
            </section>
        </>
    )
}

export default Header
