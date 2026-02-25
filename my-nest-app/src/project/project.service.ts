import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Developer } from './schemas/developer.schema';
import { Project } from './schemas/project.schema';
import { Model } from 'mongoose';

@Injectable()
export class ProjectService {
    constructor(
        @InjectModel(Developer.name) private developerModel: Model<Developer>,
        @InjectModel(Project.name) private projectModel: Model<Project>,
    ) {}
    async seed():Promise<{dev1: Developer;dev2: Developer;}> {
        const [ProjectA, ProjectB] = await Promise.all([
            this.projectModel.create(
                {title: 'Nest Js'}),
            this.projectModel.create(
                {title: 'Angular'})
        ])
        const [dev1,dev2 ]  = await Promise.all([
            this.developerModel.create({
                name: 'Rida',
                projects: [ProjectA._id,ProjectB._id],
            }),
            this.developerModel.create({
                name: 'Abdullah',
                projects: [ProjectA._id],
            })
        ])

        await Promise.all([
            this.projectModel.findByIdAndUpdate(ProjectA._id,{
                $set: {developers: [dev1._id,dev2._id]}
            }),
            this.projectModel.findByIdAndUpdate(ProjectB._id,{
                $set: {developers: [dev1._id]}
            })
        ])
        return {dev1,dev2}
    }
    async getDevelopers():Promise<Developer[]> {
        return this.developerModel.find().populate('projects').lean()
    }
    async getProjects():Promise<Project[]> {
        return this.projectModel.find().populate('developers').lean()
    }
}                      