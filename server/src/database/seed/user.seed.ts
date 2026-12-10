import { errorMonitor } from "events";
import { User } from "../../users/entities/user.entity.js";
import { AppDataSource } from "../config/orm.config.js";
import { EUserRole } from "../../enum/users.role.enum.js";
import { EProgram } from "../../enum/users.program.enum.js";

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
  'japit'
].map((user, index) => {
    return(
        {
            username : user,
            email : `${user}.uni.edu.in`,
            card_id : `${10000 + index}`,
            role : EUserRole.STUDENT,
            program : index % 2 == 0 ? EProgram.BTECH : EProgram.MTECH
        }
    )
})

async function seedUsers () {
    await AppDataSource.initialize()

    try {
        const userRepository = AppDataSource.getRepository(User);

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