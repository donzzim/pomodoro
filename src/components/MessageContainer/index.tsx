import { Bounce, ToastContainer } from "react-toastify"

type MwessageContainerProps = {
    children: React.ReactNode
}

export function MessageContainer({children}: MwessageContainerProps) {
    return <>
        {children}

        <ToastContainer
            position="top-center"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={true}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
            transition={Bounce}
        />
    </>
}