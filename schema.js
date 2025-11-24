export const typeDefs=`#graphql

type Game{
    id: ID!
    title: String!
    platform: [String!]!
    reviews: [Review!]

}
type Review{
    id: ID!
    rating: Int!
    content: String!
    game: Game!
    author: Author!

}
type Author{
    id: ID!
    name: String!
    verified: Boolean!
    reviews: [Review!]
    
}
type Query{
    reviews:[Review]
    review(id: ID!): Review
    games: [Game]
    game(id: ID!): Game

    authors: [Author]
    author(id: ID!): Author

}

type Mutation{
    deleteGame(id : ID!): [Game]
    addGame(game: AddGameInput!) : Game
}

input AddGameInput{
    title: String!, 
    platform: [String!]!
}



`



//int, float , string, boolean , ID
//type query is the entrypoint to the graph and it is a must value without it you won't be able to acces the values
//


//query variables -> if you want to  get the specific user , you would need query variable.

//related data -> 