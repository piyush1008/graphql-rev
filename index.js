import { ApolloServer } from "@apollo/server";
import {startStandaloneServer} from "@apollo/server/standalone"
import { typeDefs } from "./schema.js";
//db

import db from "./_db.js"

const resolvers={
    Query: {
        games(){
            return db.games
        },
        reviews(){
            return db.reviews
        },
        authors(){
            return db.authors
        },
        review(_, args){
            const id=args.id

            return db.reviews.find((review)=> review.id === id)
        },
        author(_, args){
            const id=args.id

            return db.reviews.find((author)=> author.id === id)
        },
        game(_, args){
            const id=args.id

            return db.reviews.find((game)=> game.id === id)
        }
        
    },
    Game:{
        reviews(parent){
            return db.reviews.filter((review)=> review.game_id===parent.id)
        }
    },
    Author:{
        reviews(parent){
            return db.reviews.filter((review)=> review.author_id===parent.id)
        }
    },
    Review:{
        author(parent){
            return db.authors.find((a)=> a.id===parent.id)
        },
        game(parent){
            return db.games.find((g)=> g.id===parent.id)
        }
    },
    Mutation:{
        deleteGame(_, args){
            db.games=db.games.filter((g)=> g.id !== args.id)
            return db.games
        },
        addGame(_, args){
            let game={
                ...args.game,
                id: Math.floor(Math.random()*10000).toString()
            }
            db.games.push(game);
            return game
        }
    }
}


//server setup
const server =new ApolloServer({
    typeDefs: typeDefs,
    resolvers:resolvers

})

const {url}=await startStandaloneServer(server,{
    listen: {port : 4000}
})

console.log("server ready at port", 4000)


//resolver = how we are handle queries , hwo we response to the query coming to the graph

