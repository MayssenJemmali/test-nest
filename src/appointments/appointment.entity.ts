import { Entity, ObjectIdColumn, ObjectId, Column, CreateDateColumn } from 'typeorm';
import { BeforeInsert, AfterLoad } from 'typeorm';

@Entity()
export class Appointment {
  @ObjectIdColumn()
  id: ObjectId;

  @Column()
  title: string;

  @Column()
  date: Date;

  @CreateDateColumn()
  createdAt: Date;

   // Hook exécuté avant l'ajout d'un rendez-vous
  @BeforeInsert()
  logBeforeInsert() {
    console.log('🔵 Un nouveau rendez-vous va être créé:', this.title);
  }

  // Hook exécuté après la récupération des rendez-vous
  @AfterLoad()
  logAfterLoad() {
    console.log('🟢 Rendez-vous récupéré:', this.title);
  }
}