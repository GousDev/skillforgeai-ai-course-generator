"use client";

import React, { useEffect, useState } from 'react'
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { TbEdit } from "react-icons/tb";
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { db } from '@/configs/db.js';
import { CourseList } from '@/configs/schema.js';
import { eq } from 'drizzle-orm';


const EditChapterList = ({ course, index, refreshData }) => {
    const [name, setName] = useState("");
    const [about, setAbout] = useState("");
    const [loading, setLoading] = useState(false);
    const Chapters = course?.courseOutput?.Chapters;

    useEffect(() => {
        setName(Chapters[index]?.ChapterName);
        setAbout(Chapters[index]?.About);
    }, [course])

    const handleUpdate = async () => {
        setLoading(true);
        Chapters[index].ChapterName = name;
        Chapters[index].About = about;

        const result = await db.update(CourseList).set({
            courseOutput: course?.courseOutput
        }).where(eq(CourseList?.id, course?.id)).returning({
            id: CourseList.id
        });

        setLoading(false);
        refreshData(true);
    }


    return (
        <Dialog>
            <DialogTrigger><TbEdit className='text-xl' /></DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit Chapter Name & About</DialogTitle>
                    <DialogDescription asChild>
                        <div>
                            <div className='mt-3'>
                                <label >Name</label>
                                <Input defaultValue={Chapters[index]?.ChapterName}
                                    onChange={(e) => setName(e.target.value)} />
                            </div>
                            <div className='mt-2'>
                                <label >About</label>
                                <Textarea className='h-40' defaultValue={Chapters[index]?.About}
                                    onChange={(e) => setAbout(e.target.value)} />
                            </div>
                        </div>
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button onClick={() => handleUpdate()}>{loading ? "Updating..." : "Update"}</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default EditChapterList