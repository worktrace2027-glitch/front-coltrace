import { Routes } from '@angular/router';
import { Inicio } from './compartidos/inicio/inicio';
import { ListarUsuarios } from './componentes/usuarios/listar-usuarios/listar-usuarios';
import { Ingresar } from './componentes/usuarios/ingresar/ingresar';
import { Administracion } from './compartidos/administracion/administracion';
import { CrearEditarUsuario } from './componentes/usuarios/crear-editar-usuario/crear-editar-usuario';
import { sesionGuard } from './guards/sesion-guard';
import { InicioAdmin } from './compartidos/administracion/inicio-admin/inicio-admin';
import { ListarGrupos } from './componentes/configuraciones/grupos-trabajo/listar-grupos/listar-grupos';
import { CrearEditarGrupo } from './componentes/configuraciones/grupos-trabajo/crear-editar-grupo/crear-editar-grupo';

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
        canActivate: [sesionGuard],
        children:[
            {path: '', component: InicioAdmin},
            {
                path: 'usuarios',
                children: [
                    { path: 'listar-usuarios', component: ListarUsuarios },         
                    { path: 'crear-editar-usuario', component: CrearEditarUsuario }
                ],
            },
            {
                path: 'grupos-trabajo',
                children:[
                    {
                        path: 'listar-grupos-trabajo', component: ListarGrupos
                    },
                    {
                        path: 'crear-editar-grupo',
                        component: CrearEditarGrupo
                    }
                ]
            }
        ]
    }
    
];
