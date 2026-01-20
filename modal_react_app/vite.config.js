import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      // Le chemin vers ton composant principal
      entry: path.resolve(__dirname, 'src/Components/Modal.jsx'),
      name: 'HrnetModal', // Le nom de la variable globale (pour les navigateurs sans module)
      fileName: (format) => `hrnet-modal.${format}.js` // Le nom des fichiers de sortie
    },
    rollupOptions: {
      // TRES IMPORTANT : On exclut React du bundle pour ne pas l'avoir en double
      external: ['react', 'react-dom'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM'
        }
      }
    }
  }
})