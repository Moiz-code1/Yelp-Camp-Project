const mongoose = require('mongoose');
const cities = require('./cities');
const { places, descriptors } = require('./seedHelpers');
const Campground = require('../models/campground');

mongoose.connect('mongodb://127.0.0.1:27017/yelp-camp');

const db = mongoose.connection;
db.on("error", console.error.bind(console, "connection error:"));
db.once("open", () => {
    console.log("Database connected");
});

const sample = array => array[Math.floor(Math.random() * array.length)];

const seedDB = async () => {
    await Campground.deleteMany({});
    for (let i = 0; i < 50; i++) {
        const random1000 = Math.floor(Math.random() * 1000);
        const price = Math.floor(Math.random() * 20) + 10;
        const camp = new Campground({
            author: '66cd5bd85e4df5c5a8959b2e',
            location: `${cities[random1000].city}, ${cities[random1000].state}`,
            title: `${sample(descriptors)} ${sample(places)}`,
            description: '    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsa, facilis in pariatur explicabo id molestias nemolibero necessitatibus exercitationem, modi tenetur doloribus animi delectus natus. Delectus dolore repellendus distinctio accusamus',
            price,
            images:
                [
                    {
                        url: 'https://res.cloudinary.com/drqaxbzdn/image/upload/v1725866032/YelpCamp/oagbsmdjsmitegsfdqhd.jpg',
                        filename: 'YelpCamp/oagbsmdjsmitegsfdqhd',

                    },
                    {
                        url: 'https://res.cloudinary.com/drqaxbzdn/image/upload/v1725866032/YelpCamp/kzodrw67hxllalob1hsj.jpg',
                        filename: 'YelpCamp/kzodrw67hxllalob1hsj',

                    },
                    {
                        url: 'https://res.cloudinary.com/drqaxbzdn/image/upload/v1725866035/YelpCamp/ospqukbxuq5kg0i2nyhj.jpg',
                        filename: 'YelpCamp/ospqukbxuq5kg0i2nyhj',

                    }
                ]
        })
        await camp.save();
    }

}

seedDB().then(() => {
    mongoose.connection.close();
})