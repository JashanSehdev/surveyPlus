import { User } from "../../users/entities/user.entity.js";
import { AppDataSource } from "../config/orm.config.js";
import { EUserRole } from "../../enum/users.role.enum.js";
import { EProgram } from "../../enum/users.program.enum.js";
import bcrypt from "bcryptjs";


async function hashPass (pass : string) : Promise<string> {
    return await bcrypt.hash(pass, 10);
}

const students = [
  'aastik',
  'manav',
  'rishi',
  'jasmeen',
  'kashish',
  'nandini',
  'mansi',
  'aaradhya',
  'garvit',
  'devansh',
  'garima',
  'hardik',
  'alex',
  'sofia',
  'mayur',
  'nishan',
  'sahil',
  'abhishek',
  'madhav',
  'olivia',
  'shinchain',
  'doreamon',
  'oggy',
  'japit',
  'keshav',
  'david',
  'raj',
  'rupali',
  'suhasini',
  'michal',
  ].map((user, index) => {
    return(
        {
            username : user,
            email : `${user}@uni.edu.in`,
            card_id : `${10000 + index}`,
            role : EUserRole.STUDENT,
            program : index % 2 == 0 ? EProgram.BTECH : EProgram.MTECH
        }
    )
})

const adminInfo = {
    username : 'admin',
    email : 'admin@uni.edu.in',
    role: EUserRole.ADMIN,
}

const creatorInfo = {
    username : 'creator',
    email : 'creator@uni.edu.in',
    role: EUserRole.CREATOR,
}


async function seedUsers () {
    await AppDataSource.initialize()

    try {
        const userRepository = AppDataSource.getRepository(User);

        const existingAdmin = await userRepository.findOneBy({email : adminInfo.email});
        if (existingAdmin) {
            console.log("admin already exists");
        } else {
            const admin = userRepository.create({...adminInfo, password_hash : await hashPass("admin@123")});
            await userRepository.save(admin);
            console.log("admin has been created");
        }

        const existingCreator = await userRepository.findOneBy({email : creatorInfo.email});

        if (existingCreator) {
            console.log('Creator already exists')
        } else {
            const creator = userRepository.create({...creatorInfo, password_hash : await hashPass('creator')});
            await userRepository.save(creator);
            console.log("creator has been created")
        }


        for (const u of students){
            const existingUser = await userRepository.findOneBy({email : u.email});

            if (existingUser) {
                console.log(`${u.username} already exist`);
                continue;
            }

            const user = userRepository.create(u);

            await userRepository.save(user)

            console.log(`${u.username} user has been created`)

        }

        console.log("Student Seeded SuccessFully")
    } catch(error) {
        console.log(`error occur while seeding data`)
        throw error
    } finally {
        await AppDataSource.destroy();
    }
}


seedUsers().catch(
    err => {
        console.log(err);
        process.exitCode = 1;
    }
)