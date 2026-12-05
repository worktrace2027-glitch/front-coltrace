import { Routes } from '@angular/router';
import { Inicio } from './compartidos/inicio/inicio';
import { ListarUsuarios } from './componentes/usuarios/listar-usuarios/listar-usuarios';
import { Ingresar } from './componentes/usuarios/ingresar/ingresar';
import { Administracion } from './compartidos/administracion/administracion';
import { CrearEditarUsuario } from './componentes/usuarios/crear-editar-usuario/crear-editar-usuario';

export const routes: Routes = [
    {
        path: '',
        component: Inicio
    },
    {
        path: "ingresar",
        component: Ingresar
    },
    {
        path: "admin",
        component: Administracion,
        children:[
            {
                path: 'usuarios',
                children: [
                    { path: 'listar-usuarios', component: ListarUsuarios },         
                    { path: 'crear-editar-usuario', component: CrearEditarUsuario }
                ],
            },
        ]
    }
    
];
