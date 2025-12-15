
console.log("hello  world")
console.log('hello  world')
console.log(`hello  world`)


let user = "premchand"
console.log("hello ", user, " how are you")
console.log("hello  " + user + " how are you")
console.log(`hello  ${user} how are you`)


console.log("point-1 \n  point-2 \n point-3")
console.log("point-1 | point-2 | point-3")
console.log(`point-1 
    point-2 
    point-3`)


let n1 = 234
let n2 = -234
let n3 = 2.34

console.log(n1, typeof n1)
console.log(n2, typeof n2)
console.log(n3, typeof n3)

let num = parseInt("34578")
console.log(num, typeof num)



let value = prompt("enter the value")
console.log(value, typeof value)


let tr = true
let fa = false

console.log(tr, typeof tr)
console.log(fa, typeof fa)
console.log("true + false =", true + false)
console.log("true + true =", true + true)
console.log("false + false =", false + false)
console.log("true - false =", true - false)
console.log("true - true =", true - true)
console.log("false - false =", false - false)


console.log(null, typeof null)
console.log(undefined, typeof undefined)


console.log(123 == "123")
console.log(123 === "123")
console.log("123" == 123)
console.log("123" === 123)
console.log(undefined == null)
console.log(undefined === null)
console.log(null == undefined)
console.log(null === undefined)


let number = 10n;
console.log(number, typeof number)

let sy = Symbol("id")
console.log(sy, typeof sy)




let arr = [1, 2, 3, 4, 5, "rty", true, false, 23.5]
console.log(arr, typeof arr)
console.log(length.arr, "length")


let arr2 = [1, 2, 3, ["hi", "hello", 4, 5, 6, [7, 8, 9, [true, false], 123, "go"], 980, null], undefined]
console.log(arr2, typeof arr2)
console.log(length.arr2, "length")


let arr3 = [1, 3, 5, 7, "Prem", true, false, { "loc": "hyd" }, function () { return "hello world" }]
console.log(arr3[4])
console.log(arr3[7])
console.log(arr3[7].loc)
console.log(arr3[8])
console.log(arr3[8]())
console.log(arr3[1] = "string")

document.writeln(`
    <div class="row">
        <div class= "col-12 col-sm-10 col-md-8 col-lg-6 col-xl-4" >
        <h1 style="text-align:center;">Leopard (Panthera pardus)</h1>
        <p style="text-align:justify;">
            The leopard is a powerful and agile wild animal known for its beautiful golden coat covered with dark rosette-shaped spots.
It belongs to the big cat family and is found in forests, grasslands, mountains, and even deserts.
Leopards are solitary animals and usually hunt alone, mostly during the night.
They are excellent climbers and often carry their prey up into trees to protect it from other animals.
Their sharp eyesight, strong jaws, and stealth make them skilled hunters.
Leopards mainly feed on deer, antelope, and smaller animals.
Because of their adaptability, leopards can survive in many different environments.
</p>
    <img src="https://t4.ftcdn.net/jpg/07/85/88/89/360_F_785888921_sdoK7RHKfMNJ95kuKVPGJZTiByiXwbRe.jpg" alt="" style="display:block; margin:auto; width:300px; height:300px;">
    </div>

    <div class= "col-12 col-sm-10 col-md-8 col-lg-6 col-xl-4" >
    <h1 style="text-align:center;">tiger</h1>
    <p style="text-align:justify;">
    The tiger is a large and powerful wild animal known for its striking orange coat with bold black stripes.
It is the largest member of the cat family and is mainly found in forests, grasslands, and mangroves.
Tigers are solitary animals and prefer to live and hunt alone.
They are strong swimmers and often enjoy cooling off in water.
With sharp claws and strong muscles, tigers are excellent hunters.
Their diet mainly includes deer, wild boar, and other large animals.
Tigers are symbols of strength and courage and play an important role in maintaining forest ecosystems.
    </p>
    <img src="https://cdn.wallpapersafari.com/15/27/DrnQTi.jpg" alt="" style="display:block; margin:auto; width:300px; height:300px;">
    </div>

    <div class= "col-12 col-sm-10 col-md-8 col-lg-6 col-xl-4" >
    <h1 style="text-align:center;"> black panther
    </h1>
    <p style="text-align:justify;">
    The lion is a majestic wild animal often called the king of the jungle.
It has a strong, muscular body, and male lions are easily recognized by their thick mane.
Lions mostly live in grasslands and open forests, especially in Africa.
They are social animals and usually live in groups called prides.
Lions are powerful hunters, but females do most of the hunting for the group.
Their diet mainly includes deer, buffalo, and other large animals.
Lions symbolize strength, courage, and leadership in the wild.
    </p>
    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsT5r1IA0c5cM8c-hs91snmkuAA9fPzHRtuXoYEVv8oQ&s" alt="" style="display:block; margin:auto; width:300px; height:300px;">
    </div>


    <div class= "col-12 col-sm-10 col-md-8 col-lg-6 col-xl-4" >
    <h1 style="text-align:center;">raccoon
    </h1>
    <p style="text-align:justify;">
    The raccoon is a small to medium-sized mammal known for its distinctive grayish fur and black “mask” around its eyes.
It has a ringed bushy tail and sharp, nimble front paws that help it explore and grab food.
Raccoons are highly curious and intelligent animals, often solving problems to get what they want.
They are excellent swimmers and climbers, able to navigate trees and water with ease.
Raccoons are mostly nocturnal, meaning they are most active at night.
They eat a varied diet that includes fruits, insects, small animals, and human leftovers.
Raccoons live in forests, near water, and increasingly close to human settlements.
    </p>
    <img src="https://images.wallpaperscraft.com/image/single/raccoon_animal_underwater_1343115_300x168.jpg" alt="" style="display:block; margin:auto; width:300px; height:300px;">
    </div>



    <div class= "col-12 col-sm-10 col-md-8 col-lg-6 col-xl-4" ">
    <h1 style="text-align:center;">wolf
    </h1>
    <p style="text-align:justify;">
    The wolf is a powerful wild animal known for its sharp intelligence and strong sense of teamwork.
It has thick fur, sharp teeth, and piercing eyes that help it survive in cold and harsh environments.
Wolves usually live in forests, mountains, and grasslands across many parts of the world.
They are social animals and live in groups called packs.
Wolves communicate with each other using howls, body language, and sounds.
They are skilled hunters that rely on cooperation to catch prey.
Wolves play an important role in maintaining balance in natural ecosystems.
    </p>
    <img src="https://images.wallpaperscraft.com/image/single/wolf_predator_howl_134450_300x168.jpg" alt="" style="display:block; margin:auto; width:300px; height:300px;">
    </div>




    <div class= "col-12 col-sm-10 col-md-8 col-lg-6 col-xl-4" >
    <h1 style="text-align:center;">eagle
    </h1>
    <p style="text-align:justify;">
    The eagle is a large and powerful bird of prey known for its sharp eyesight and strong hooked beak.
It has broad wings and strong talons, which make it an excellent hunter.
Eagles are found in mountains, forests, and near large bodies of water across many parts of the world.
They are solitary hunters, often soaring high in the sky to spot prey from great distances.
Their diet mainly includes fish, small mammals, and other birds.
Eagles build large nests, called eyries, usually in tall trees or cliffs.
They symbolize freedom, strength, and courage in many cultures.
    </p>
    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfqSspocpz5EWc7ARL6eY6YknCMBz5sUmL-A&s" alt="" style="display:block; margin:auto; width:300px; height:300px;">
    </div>



    <div class= "col-12 col-sm-10 col-md-8 col-lg-6 col-xl-4" >
    <h1 style="text-align:center;">elephant
    </h1>
    <p style="text-align:justify;">
    The elephant is the largest land animal, known for its massive body, long trunk, and large ears.
It has thick gray skin and strong tusks made of ivory, which it uses for digging, lifting, and defense.
Elephants are highly intelligent and social animals, usually living in herds led by a matriarch.
They communicate with each other using sounds, vibrations, and body language.
Elephants are herbivores, feeding on grasses, leaves, fruits, and bark.
They play a crucial role in their ecosystems by spreading seeds and creating water sources.
Elephants symbolize strength, wisdom, and loyalty in many cultures.
    </p>
    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNhoZPWibWF9YQVzzvSoqAj8MyfXPvJaZ50A&s" alt="" style="display:block; margin:auto; width:300px; height:300px;">
    </div>




    <div class= "col-12 col-sm-10 col-md-8 col-lg-6 col-xl-4" >
    <h1 style="text-align:center;">horse
    </h1>
    <p style="text-align:justify;">
    The horse is a strong and graceful animal known for its speed, endurance, and beauty.
It has a muscular body, long legs, and a flowing mane and tail.
Horses are herbivores, feeding mainly on grass, hay, and grains.
They are highly social animals and often live in groups called herds.
Horses have been domesticated for thousands of years and are used for riding, work, and sports.
They communicate through body language, sounds, and expressions.
Horses symbolize freedom, strength, and companionship in many cultures.
    </p>
    <img src="https://c4.wallpaperflare.com/wallpaper/674/710/567/8k-cute-animals-horses-wallpaper-preview.jpg" alt="" style="display:block; margin:auto; width:300px; height:300px;">
    </div>




    <div class= "col-12 col-sm-10 col-md-8 col-lg-6 col-xl-4" >
    <h1 style="text-align:center;">wild cat
    </h1>
    <p style="text-align:justify;">
    The wild cat is a small to medium-sized feline known for its agility, sharp claws, and keen eyesight.
It has a sleek body, flexible muscles, and fur that often helps it blend into its environment.
Wild cats are solitary hunters, mostly active during dawn, dusk, or night.
They feed on small mammals, birds, insects, and sometimes reptiles.
These cats are excellent climbers and can move silently to stalk their prey.
Wild cats are found in forests, grasslands, and mountainous regions around the world.
They symbolize independence, stealth, and sharp instincts in nature.
    </p>
    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZYjY24R9G3qtrBVC4TSri9usAtAaauDl8ow&s" alt="" style="display:block; margin:auto; width:300px; height:300px;">
    </div>



    <div class= "col-12 col-sm-10 col-md-8 col-lg-6 col-xl-4" >
    <h1 style="text-align:center;">squirrel
    </h1>
    <p style="text-align:justify;">
    The animal in the image is a squirrel, a small agile mammal known for its bushy tail and sharp claws.
Squirrels have soft fur and strong hind legs that help them jump and climb trees with ease.
They are very active and spend much of their time foraging for food like nuts, seeds, and fruits.
Squirrels are excellent climbers and often live in wooded areas, parks, and gardens.
They use their tail for balance and to keep warm in cold weather.
Squirrels are known for storing food in hidden spots called caches to eat later.
These animals are curious, quick, and a common sight in many parts of the world.
    </p>
    <img src="https://images.pexels.com/photos/460775/pexels-photo-460775.jpeg?cs=srgb&dl=pexels-pixabay-460775.jpg&fm=jpg" alt="" style="display:block; margin:auto; width:300px; height:300px;">
    </div>



    <div class= "col-12 col-sm-10 col-md-8 col-lg-6 col-xl-4" >
    <h1 style="text-align:center;">scarlet honeyeater
    </h1>
    <p style="text-align:justify;">
    The animal in this image is a scarlet honeyeater, a small, brightly colored bird known for its vivid red plumage.
It has a slender body, sharp beak, and tiny claws suited for perching on branches.
Scarlet honeyeaters are mostly found in forests, woodlands, and gardens in Australia and nearby regions.
They feed primarily on nectar but also eat insects and small fruits.
These birds are highly active and agile, often flitting from flower to flower in search of food.
Their bright colors and cheerful movements make them easy to spot in their habitats.
Scarlet honeyeaters symbolize beauty, energy, and the delicate balance of nature.
    </p>
    <img src="https://images.pexels.com/photos/36762/scarlet-honeyeater-bird-red-feathers.jpg?auto=compress&cs=tinysrgb&dpr=1&w=500" alt="" style="display:block; margin:auto; width:300px; height:300px;">
    </div>




    <div class= "col-12 col-sm-10 col-md-8 col-lg-6 col-xl-4" >
    <h1 style="text-align:center;">peacock
    </h1>
    <p style="text-align:justify;">
    The peacock is a large and colorful bird known for its vibrant, iridescent plumage and long, elegant tail feathers.
Male peacocks display their striking tail feathers in a fan shape to attract mates.
They have bright blue and green feathers with eye-like patterns called ocelli.
Peacocks are native to South Asia but are now found in many parts of the world.
They are omnivores, feeding on grains, insects, small reptiles, and plants.
Peacocks are ground feeders but can fly short distances to escape predators.
They symbolize beauty, pride, and grace in many cultures around the world.
    </p>
    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqi57e1-cj0Rh9nlA1nIm9MgC7pT3xOMItAg&s" alt="" style="display:block; margin:auto; width:300px; height:300px;">
    </div>

    </div>
`)

