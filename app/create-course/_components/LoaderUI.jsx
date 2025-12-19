import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogHeader,
    AlertDialogTitle,

} from "@/components/ui/alert-dialog"
import Image from "next/image"

const LoaderUI = ({ visible }) => {
    return (
        <>
            <AlertDialog open={visible}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle></AlertDialogTitle>
                        <AlertDialogDescription asChild>
                            <div className="p-4 flex flex-col items-center">
                                <Image src={'/loader.gif'} width={100} height={100} alt="loader" unoptimized />
                                <h2 className="py-2 text-lg ">Creating your course outline with AI magic…</h2>
                            </div>
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                </AlertDialogContent>
            </AlertDialog>
        </>
    )
}

export default LoaderUI