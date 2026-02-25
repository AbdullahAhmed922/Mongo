import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Book } from './schemas/book.schema';
import { Model } from 'mongoose';
import { Library } from './schemas/library.schema';

@Injectable()
export class LibraryService {
    constructor(
        @InjectModel(Book.name) private bookModel: Model<Book>,
        @InjectModel(Library.name) private libraryModel: Model<Library>,
    ){}

    async createLibrary(): Promise<Library> {
        const book1 = await this.bookModel.create(
            {title: "The Great Gatsby", author: "F. Scott Fitzgerald"})
        const book2 = await this.bookModel.create(
            {title: "To Kill a Mockingbird", author: "Harper Lee"})

        const Library = new this.libraryModel({
            name: "City Library",
            books: [book1._id, book2._id]
        })
        return Library.save();
        // return await this.libraryModel.create({ books: [book1, book2] });
    }
    async getLibraries(): Promise<Library[]>{
        return this.libraryModel.find().populate('books')
    }
}
