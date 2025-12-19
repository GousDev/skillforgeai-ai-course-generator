"use client"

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
} from "@/components/ui/dialog"
import { TbEdit } from "react-icons/tb";
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { db } from '@/configs/db.js';
import { CourseList } from '@/configs/schema.js';
import { eq } from 'drizzle-orm';


const EditBasicInfo = ({ course, refreshData }) => {
    const [name, setName] = useState("");
    const [desc, setDesc] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setName(course?.courseOutput?.CourseName);
        setDesc(course?.courseOutput?.Description);
    }, [course])

    const handleUpdate = async () => {
        setLoading(true);
        course.courseOutput.CourseName = name;
        course.courseOutput.Description = desc;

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
            <DialogTrigger><TbEdit className='text-3xl' /></DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit Course Title & Description</DialogTitle>
                    <DialogDescription asChild>
                        <div>

                            <div className='mt-3'>
                                <label >Title</label>
                                <Input defaultValue={course?.courseOutput?.CourseName}
                                    onChange={(e) => setName(e.target.value)} />
                            </div>
                            <div className='mt-2'>
                                <label >Description</label>
                                <Textarea className='h-40' defaultValue={course?.courseOutput?.Description}
                                    onChange={(e) => setDesc(e.target.value)} />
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

export default EditBasicInfo