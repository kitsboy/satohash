import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import i18n from './setup'
import de from './inline/de.js'
import pt from './inline/pt.js'
import sw from './inline/sw.js'
import {
  LANGUAGES as languages,
  getInitialLang,
  normalizeLang,
  syncLangToUrl,
  getLanguageMeta,
  STORAGE_KEY
} from './language.js'

export { languages }

export const translations = {
  en: {
    nav: {
      vault: 'Vault',
      stamp: 'Stamp',
      atlas: 'Atlas',
      dashboard: 'Dashboard',
      contracts: 'Contracts',
      settings: 'Settings',
      developer: 'Developer API',
      templates: 'Templates',
      verify: 'Verify',
      network: 'Network',
      trust: 'Trust Center',
      explorer: 'Explorer',
      batch: 'Batch Stamp',
      snapper: 'Web Capture',
      protocolStats: 'Protocol Stats',
      more: 'More'
    },
    stamp: {
      title: 'Stamp Document',
      subtitle:
        'The file stays. Calendars write the fingerprint into Bitcoin. Our node checks the block.',
      dropzone: 'Drop file or click to select',
      hashLabel: 'SHA-256 Hash',
      stamp: 'Stamp to Bitcoin',
      stamping: 'Stamping…',
      success: 'Anchored to Bitcoin',
      coSigners: 'Co-Signers',
      addCoSigner: 'Add Co-Signer'
    },
    vault: {
      title: 'Proof Vault',
      subtitle: 'Your anchored documents',
      titleHero: 'Evidence Workbench',
      subtitleHero:
        'Manage your absolute ledger. All assets are cryptographically anchored to the Bitcoin mainnet.',
      search: 'Search vault…',
      download: 'Download OTS',
      verify: 'Verify',
      certificate: 'Certificate',
      pending: 'Pending',
      confirmed: 'Confirmed',
      serverUnreachable: 'Server unreachable — showing cached proofs from this browser.',
      loadMoreFailed: 'Could not load more proofs. Check your connection and try again.',
      syncOffline: 'Sync Offline Queue',
      syncing: 'Syncing…',
      backupVault: 'Backup Vault',
      importVault: 'Import Vault',
      forensicAudit: 'Generate Forensic Audit'
    },
    snapper: {
      heroTitle: 'Snap & STAMP',
      heroSubtitle:
        'Capture immutable forensic snapshots of any domain. Secure digital history before it is altered.',
      targetLabel: 'Target Domain Ingest',
      urlPlaceholder: 'https://institutional-archive.org/legal-entry',
      captureButton: 'Execute Forensic Snap',
      capturing: 'Initializing crawl…',
      invalidUrl: 'Please enter a valid URL'
    },
    common: {
      loading: 'Loading…',
      error: 'Error',
      retry: 'Retry',
      cancel: 'Cancel',
      save: 'Save',
      close: 'Close',
      back: 'Back',
      next: 'Next',
      submit: 'Submit',
      status: 'Status',
      date: 'Date',
      actions: 'Actions'
    },
    landing: {
      heroTitle: 'Anchor Your Documents to Bitcoin — Verifiable by Anyone',
      heroSubtitle:
        'Create proof that your documents existed at a specific time. The file stays on your device. Bitcoin keeps the receipt.',
      heroCta: 'Stamp a Document Now',
      heroCta2: 'See How It Works',
      step1: 'Hash locally',
      step2: 'Anchor to Bitcoin',
      step3: 'Verify by anyone',
      socialProof: 'Hash on your device. Bitcoin keeps the receipt.',
      tryTemplate: 'Try a template for free',
      features: {
        title: 'Everything You Need for Tamper-Proof Documents',
        subtitle: 'Professional-grade document timestamping anchored to Bitcoin and open standards'
      }
    },
    templates: {
      pageTitle: 'Templates',
      subtitle: 'Choose a template to pre-fill your document and anchor it to Bitcoin',
      searchPlaceholder: 'Search templates…',
      downloadPdf: 'Download PDF',
      emailPackage: 'Email Package',
      anchorBitcoin: 'Anchor to Bitcoin',
      saveVault: 'Save to Vault',
      print: 'Print Document',
      backToTemplates: '← Back to Templates',
      preview: 'Preview',
      shareLink: 'Copy Share Link',
      darkMode: 'Dark Mode',
      fieldsComplete: 'Fields Complete',
      checklist: 'Checklist',
      versionHistory: 'Version History',
      restore: 'Restore',
      zeroKnowledge: 'Zero-Knowledge',
      zeroKnowledgeDesc:
        'Your document contents never leave your device — only the SHA-256 hash is sent to the server.',
      progress: 'of fields filled'
    },
    contracts: {
      pageTitle: 'Contracts',
      newArtifact: 'Create New Artifact',
      downloadAll: 'Download All',
      statusDraft: 'Draft',
      statusSigned: 'Signed',
      statusTimestamped: 'Timestamped',
      edit: 'Edit',
      delete: 'Delete',
      inspector: 'Inspector',
      documentName: 'Document Name',
      proofPackage: 'Proof Package',
      emailPackage: 'Email Package',
      otsQr: 'OTS Verification QR',
      scanToVerify: 'Scan to Verify'
    },
    verify: {
      pageTitle: 'Verify Document',
      subtitle:
        'Upload a document and its .ots proof file to confirm authenticity against the Bitcoin blockchain',
      verified: 'Verified',
      invalid: 'Invalid',
      pending: 'Pending Confirmation',
      copyHash: 'Copy Hash',
      viewOnChain: 'View on Chain'
    },
    forum: {
      pageTitle: 'Forum',
      subtitle: 'Discuss timestamping, Bitcoin proofs, and tamper-evident documents.',
      newThread: 'Start a New Thread',
      threadTitle: 'Thread title',
      yourName: 'Your name',
      createThread: 'Create',
      writePost: 'Write your post…',
      postReply: 'Post Reply',
      backToForum: '← Back to Forum',
      noDiscussions: 'No discussions yet',
      npubRequired: 'Connect your Nostr identity in Settings before posting in the forum.'
    },
    dashboard: {
      welcome: 'Welcome to Satohash',
      welcomeSubtitle:
        'Your hub for tamper-evident document management. Stamp, verify, and manage all your timestamped documents in one place.',
      dismiss: 'Dismiss',
      recentActivity: 'Recent Activity',
      quickActions: 'Quick Actions',
      mirror: 'Global Mirroring',
      nominal: 'Nominal',
      mirrorTip:
        'Your proof is replicated across multiple geographic nodes simultaneously, so a single server failure cannot take it down. Keep your own .ots copy safe too.',
      height: 'Bitcoin Height',
      privacy: 'Privacy Layer',
      onDevice: 'On device',
      privacyTip:
        'The file stays on your device. We receive only a fingerprint, so the document itself is never shown during verification.',
      vaultTitle: 'Dark Vault',
      vaultTip:
        'When enabled, your file is encrypted with AES-256-GCM directly in your browser before any processing. Only you hold the key. Not even Satohash can read your document — we only ever see the encrypted hash.',
      vaultSub: 'Encrypted on this device',
      vaultAes: 'AES-256-GCM encrypted locally',
      vaultKey: 'Your key never leaves your browser',
      vaultHash: 'Encrypted hash anchored to Bitcoin',
      vaultBody:
        'Turn on Dark Vault with the switch in the drop zone above. The file stays private. Only the timestamp proof is public.',
      vaultPhase: 'Early version — the switch is in the drop zone above',
      quickAccess: 'Quick Access',
      stampDoc: 'Stamp a Document',
      stampDocSub: 'Hash and anchor any file',
      verifyProof: 'Verify a Proof',
      verifyProofSub: 'Check a .ots timestamp',
      contracts: 'Contracts',
      contractsSub: 'Local drafts',
      devApi: 'Developer API',
      devApiSub: 'Keys, webhooks, endpoints',
      network: 'Network Status',
      networkTip:
        'Live indicators for the nodes that check and copy your proof on their own. Green means things are working normally.',
      legal: 'Legal Compliance',
      eidas: 'EU electronic signature law',
      esign: 'US federal e-sign act',
      ueta: 'Uniform state e-transactions',
      legalLink: 'View the compliance report',
      missionTitle: 'The Giving Machine',
      missionBody:
        'Each anchor supports keeping a public record of what existed. Satohash is a non-profit protocol. Money that comes in goes to running the open witness network and widening access.',
      missionLink: 'Read about Satohash'
    },
    settings: {
      pageTitle: 'Settings',
      theme: 'Theme',
      language: 'Language',
      account: 'Account',
      notifications: 'Notifications',
      save: 'Save Changes',
      darkMode: 'Dark Mode',
      lightMode: 'Light Mode'
    },
    access: {
      signIn: 'Sign In',
      title: 'Welcome to Satohash',
      subtitle: 'The professional standard for Bitcoin-anchored proof of existence',
      getStarted: 'Get Started',
      learnMore: 'Learn More',
      notConnected: 'Not Connected'
    },
    errors: {
      generic: 'Something went wrong',
      network: 'Network error — please try again',
      hashFailed: 'Hash generation failed',
      stampFailed: 'Failed to stamp document',
      verifyFailed: 'Verification failed',
      loadFailed: 'Failed to load'
    },
    footer: {
      verifyAt: 'Verify this document at',
      poweredBy: 'Powered by OpenTimestamps & Bitcoin',
      createdBy: 'Created by',
      rights: 'All rights reserved'
    }
  },
  es: {
    nav: {
      vault: 'Bóveda',
      stamp: 'Sellar',
      atlas: 'Atlas',
      dashboard: 'Panel',
      contracts: 'Contratos',
      settings: 'Ajustes',
      developer: 'API Dev',
      templates: 'Plantillas',
      verify: 'Verificar',
      network: 'Red',
      trust: 'Centro de Confianza'
    },
    stamp: {
      title: 'Sellar Documento',
      subtitle:
        'El archivo se queda. Los calendarios escriben la huella en Bitcoin. Nuestro nodo comprueba el bloque.',
      dropzone: 'Suelta el archivo o haz clic para seleccionar',
      hashLabel: 'Hash SHA-256',
      stamp: 'Sellar en Bitcoin',
      stamping: 'Sellando…',
      success: 'Anclado en Bitcoin',
      coSigners: 'Co-Firmantes',
      addCoSigner: 'Añadir Co-Firmante'
    },
    vault: {
      title: 'Bóveda de Pruebas',
      subtitle: 'Tus documentos anclados',
      titleHero: 'Banco de Evidencia',
      subtitleHero:
        'Gestiona tu libro mayor. Todos los activos están anclados criptográficamente en Bitcoin.',
      search: 'Buscar…',
      download: 'Descargar OTS',
      verify: 'Verificar',
      certificate: 'Certificado',
      pending: 'Pendiente',
      confirmed: 'Confirmado',
      serverUnreachable: 'Servidor no disponible — mostrando pruebas en caché de este navegador.',
      loadMoreFailed:
        'No se pudieron cargar más pruebas. Comprueba tu conexión e inténtalo de nuevo.',
      syncOffline: 'Sincronizar cola sin conexión',
      syncing: 'Sincronizando…',
      backupVault: 'Respaldar bóveda',
      importVault: 'Importar bóveda',
      forensicAudit: 'Generar auditoría forense'
    },
    snapper: {
      heroTitle: 'Captura y SELLO',
      heroSubtitle:
        'Captura instantáneas forenses inmutables de cualquier dominio antes de que se alteren.',
      targetLabel: 'Ingesta de dominio objetivo',
      urlPlaceholder: 'https://archivo-institucional.org/entrada-legal',
      captureButton: 'Ejecutar captura forense',
      capturing: 'Inicializando rastreo…',
      invalidUrl: 'Introduce una URL válida'
    },
    common: {
      loading: 'Cargando…',
      error: 'Error',
      retry: 'Reintentar',
      cancel: 'Cancelar',
      save: 'Guardar',
      close: 'Cerrar',
      back: 'Atrás',
      next: 'Siguiente',
      submit: 'Enviar',
      status: 'Estado',
      date: 'Fecha',
      actions: 'Acciones'
    },
    landing: {
      heroTitle: 'Ancla tus Documentos a Bitcoin — Verificable por cualquiera',
      heroSubtitle:
        'Crea una prueba de que tus documentos existieron en un momento concreto. El archivo se queda en tu dispositivo. Bitcoin guarda el recibo.',
      heroCta: 'Sellar un Documento Ahora',
      heroCta2: 'Ver Cómo Funciona',
      step1: 'Hash local',
      step2: 'Anclar a Bitcoin',
      step3: 'Verificar por cualquiera',
      socialProof: 'Hashea en tu dispositivo. Bitcoin guarda el recibo.',
      tryTemplate: 'Prueba una plantilla gratis',
      features: {
        title: 'Todo lo que Necesitas para Documentos a Prueba de Manipulaciones',
        subtitle: 'Sellado de tiempo documental de nivel profesional, anclado a Bitcoin y a estándares abiertos'
      }
    },
    templates: {
      pageTitle: 'Plantillas',
      subtitle: 'Elige una plantilla para pre-rellenar tu documento y anclarlo a Bitcoin',
      searchPlaceholder: 'Buscar plantillas…',
      downloadPdf: 'Descargar PDF',
      emailPackage: 'Enviar Paquete',
      anchorBitcoin: 'Anclar a Bitcoin',
      saveVault: 'Guardar en Bóveda',
      print: 'Imprimir Documento',
      backToTemplates: '← Volver a Plantillas',
      preview: 'Vista Previa',
      shareLink: 'Copiar Enlace',
      darkMode: 'Modo Oscuro',
      fieldsComplete: 'Campos Completados',
      checklist: 'Lista de Verificación',
      versionHistory: 'Historial de Versiones',
      restore: 'Restaurar',
      zeroKnowledge: 'Conocimiento Cero',
      zeroKnowledgeDesc:
        'El contenido de tu documento nunca sale de tu dispositivo — solo se envía el hash SHA-256 al servidor.',
      progress: 'de campos completados'
    },
    contracts: {
      pageTitle: 'Contratos',
      newArtifact: 'Crear Nuevo Artefacto',
      downloadAll: 'Descargar Todo',
      statusDraft: 'Borrador',
      statusSigned: 'Firmado',
      statusTimestamped: 'Con Marca de Tiempo',
      edit: 'Editar',
      delete: 'Eliminar',
      inspector: 'Inspector',
      documentName: 'Nombre del Documento',
      proofPackage: 'Paquete de Prueba',
      emailPackage: 'Enviar Paquete',
      otsQr: 'QR de Verificación OTS',
      scanToVerify: 'Escanear para Verificar'
    },
    verify: {
      pageTitle: 'Verificar Documento',
      subtitle:
        'Sube un documento y su archivo de prueba .ots para confirmar la autenticidad en la blockchain de Bitcoin',
      verified: 'Verificado',
      invalid: 'Inválido',
      pending: 'Confirmación Pendiente',
      copyHash: 'Copiar Hash',
      viewOnChain: 'Ver en Cadena'
    },
    forum: {
      pageTitle: 'Foro',
      subtitle:
        'Debate sobre sellado de tiempo, pruebas Bitcoin y documentos a prueba de manipulación.',
      newThread: 'Iniciar un Nuevo Hilo',
      threadTitle: 'Título del hilo',
      yourName: 'Tu nombre',
      createThread: 'Crear',
      writePost: 'Escribe tu mensaje…',
      postReply: 'Publicar Respuesta',
      backToForum: '← Volver al Foro',
      noDiscussions: 'Aún no hay discusiones',
      npubRequired: 'Conecta tu identidad Nostr en Ajustes antes de publicar en el foro.'
    },
    dashboard: {
      welcome: 'Bienvenido a Satohash',
      welcomeSubtitle:
        'Tu centro de gestión de documentos a prueba de manipulación. Sella, verifica y administra todos tus documentos con sello de tiempo en un solo lugar.',
      dismiss: 'Descartar',
      recentActivity: 'Actividad Reciente',
      quickActions: 'Acciones Rápidas',
      mirror: 'Réplica global',
      nominal: 'Normal',
      mirrorTip:
        'Tu prueba se replica en varios nodos geográficos a la vez, de modo que una sola caída de servidor no puede hacerla desaparecer. Conserva también tu propia copia .ots en un lugar seguro.',
      height: 'Altura de Bitcoin',
      privacy: 'Capa de privacidad',
      onDevice: 'En el dispositivo',
      privacyTip:
        'El archivo se queda en tu dispositivo. Solo recibimos una huella, así que el documento no se muestra al verificar.',
      vaultTitle: 'Dark Vault',
      vaultTip:
        'Si está activa, el archivo se cifra con AES-256-GCM en tu navegador antes de cualquier proceso. Solo tú tienes la clave. Satohash no puede leer el documento: solo vemos la huella cifrada.',
      vaultSub: 'Cifrada en este dispositivo',
      vaultAes: 'Cifrado AES-256-GCM en el dispositivo',
      vaultKey: 'Tu clave no sale del navegador',
      vaultHash: 'La huella cifrada se ancla a Bitcoin',
      vaultBody:
        'Activa Dark Vault con el interruptor de la zona de arriba. El archivo se queda en privado. Solo la prueba de tiempo es pública.',
      vaultPhase: 'Versión temprana — el interruptor está en la zona de arriba',
      quickAccess: 'Acceso rápido',
      stampDoc: 'Sellar un documento',
      stampDocSub: 'Huella y ancla de cualquier archivo',
      verifyProof: 'Verificar una prueba',
      verifyProofSub: 'Revisar un sello .ots',
      contracts: 'Contratos',
      contractsSub: 'Borradores locales',
      devApi: 'API para desarrolladores',
      devApiSub: 'Claves, webhooks y endpoints',
      network: 'Estado de la red',
      networkTip:
        'Indicadores en vivo de los nodos que comprueban y copian tu prueba por su cuenta. Verde significa que todo funciona con normalidad.',
      legal: 'Cumplimiento legal',
      eidas: 'Ley de firma electrónica de la UE',
      esign: 'Ley federal de firma electrónica de EE. UU.',
      ueta: 'Ley estatal uniforme de transacciones electrónicas',
      legalLink: 'Ver el informe de cumplimiento',
      missionTitle: 'La máquina de dar',
      missionBody:
        'Cada ancla ayuda a guardar un registro público de lo que existió. Satohash es un protocolo sin ánimo de lucro. El dinero que entra mantiene la red abierta de testigos y amplía el acceso.',
      missionLink: 'Leer sobre Satohash'
    },
    settings: {
      pageTitle: 'Ajustes',
      theme: 'Tema',
      language: 'Idioma',
      account: 'Cuenta',
      notifications: 'Notificaciones',
      save: 'Guardar Cambios',
      darkMode: 'Modo Oscuro',
      lightMode: 'Modo Claro'
    },
    access: {
      signIn: 'Iniciar Sesión',
      title: 'Bienvenido a Satohash',
      subtitle: 'El estándar profesional para pruebas de existencia ancladas a Bitcoin',
      getStarted: 'Comenzar',
      learnMore: 'Más Información'
    },
    errors: {
      generic: 'Algo salió mal',
      network: 'Error de red — por favor inténtalo de nuevo',
      hashFailed: 'Error al generar el hash',
      stampFailed: 'Error al sellar el documento',
      verifyFailed: 'Error en la verificación',
      loadFailed: 'Error al cargar'
    },
    footer: {
      verifyAt: 'Verifica este documento en',
      poweredBy: 'Desarrollado con OpenTimestamps y Bitcoin',
      createdBy: 'Creado por',
      rights: 'Todos los derechos reservados'
    }
  },
  fr: {
    nav: {
      vault: 'Coffre',
      stamp: 'Tamponner',
      atlas: 'Atlas',
      dashboard: 'Tableau de bord',
      contracts: 'Contrats',
      settings: 'Paramètres',
      developer: 'API Dev',
      templates: 'Modèles',
      verify: 'Vérifier',
      network: 'Réseau',
      trust: 'Centre de confiance'
    },
    stamp: {
      title: 'Horodater le document',
      subtitle:
        'Le fichier reste. Les calendriers écrivent l’empreinte dans Bitcoin. Notre nœud vérifie le bloc.',
      dropzone: 'Déposez un fichier ou cliquez pour sélectionner',
      hashLabel: 'Hash SHA-256',
      stamp: 'Tamponner sur Bitcoin',
      stamping: 'Tampon en cours…',
      success: 'Ancré sur Bitcoin',
      coSigners: 'Co-Signataires',
      addCoSigner: 'Ajouter Co-Signataire'
    },
    vault: {
      title: 'Coffre de preuves',
      subtitle: 'Vos documents ancrés',
      titleHero: 'Atelier de preuves',
      subtitleHero:
        'Gérez votre registre absolu. Tous les actifs sont ancrés cryptographiquement sur Bitcoin.',
      search: 'Rechercher…',
      download: 'Télécharger OTS',
      verify: 'Vérifier',
      certificate: 'Certificat',
      pending: 'En attente',
      confirmed: 'Confirmé',
      serverUnreachable: 'Serveur inaccessible — affichage des preuves en cache de ce navigateur.',
      loadMoreFailed:
        'Impossible de charger plus de preuves. Vérifiez votre connexion et réessayez.',
      syncOffline: 'Synchroniser la file hors ligne',
      syncing: 'Synchronisation…',
      backupVault: 'Sauvegarder le coffre',
      importVault: 'Importer le coffre',
      forensicAudit: 'Générer un audit forensique'
    },
    snapper: {
      heroTitle: 'Capture et TAMPON',
      heroSubtitle:
        'Capturez des instantanés forensiques immuables de tout domaine avant modification.',
      targetLabel: 'Ingestion du domaine cible',
      urlPlaceholder: 'https://archives-institutionnelles.org/entree-legale',
      captureButton: 'Exécuter la capture forensique',
      capturing: 'Initialisation du crawl…',
      invalidUrl: 'Veuillez saisir une URL valide'
    },
    common: {
      loading: 'Chargement…',
      error: 'Erreur',
      retry: 'Réessayer',
      cancel: 'Annuler',
      save: 'Enregistrer',
      close: 'Fermer',
      back: 'Retour',
      next: 'Suivant',
      submit: 'Soumettre',
      status: 'Statut',
      date: 'Date',
      actions: 'Actions'
    },
    landing: {
      heroTitle: 'Ancrez vos documents sur Bitcoin — vérifiable par tous',
      heroSubtitle:
        'Créez une preuve que vos documents ont existé à un moment précis. Le fichier reste sur votre appareil. Bitcoin garde le reçu.',
      heroCta: 'Tamponner un Document Maintenant',
      heroCta2: 'Voir Comment Ça Marche',
      step1: 'Hash local',
      step2: 'Ancrage sur Bitcoin',
      step3: 'Vérifier par tous',
      socialProof: 'Hachez sur votre appareil. Bitcoin garde le reçu.',
      tryTemplate: 'Essayez un modèle gratuitement',
      features: {
        title: "Tout ce qu'il Faut pour des Documents Inviolables",
        subtitle: 'Horodatage documentaire de qualité professionnelle, ancré sur Bitcoin et des standards ouverts'
      }
    },
    templates: {
      pageTitle: 'Modèles',
      subtitle: "Choisissez un modèle pour pré-remplir votre document et l'ancrer sur Bitcoin",
      searchPlaceholder: 'Rechercher des modèles…',
      downloadPdf: 'Télécharger PDF',
      emailPackage: 'Envoyer le Paquet',
      anchorBitcoin: 'Ancrer sur Bitcoin',
      saveVault: 'Enregistrer dans le Coffre',
      print: 'Imprimer le Document',
      backToTemplates: '← Retour aux Modèles',
      preview: 'Aperçu',
      shareLink: 'Copier le Lien',
      darkMode: 'Mode Sombre',
      fieldsComplete: 'Champs Remplis',
      checklist: 'Liste de Contrôle',
      versionHistory: 'Historique des Versions',
      restore: 'Restaurer',
      zeroKnowledge: 'Zéro Connaissance',
      zeroKnowledgeDesc:
        'Le contenu de votre document ne quitte jamais votre appareil — seul le hash SHA-256 est envoyé au serveur.',
      progress: 'des champs remplis'
    },
    contracts: {
      pageTitle: 'Contrats',
      newArtifact: 'Créer un Nouvel Artefact',
      downloadAll: 'Tout Télécharger',
      statusDraft: 'Brouillon',
      statusSigned: 'Signé',
      statusTimestamped: 'Horodaté',
      edit: 'Modifier',
      delete: 'Supprimer',
      inspector: 'Inspecteur',
      documentName: 'Nom du Document',
      proofPackage: 'Paquet de Preuve',
      emailPackage: 'Envoyer le Paquet',
      otsQr: 'QR de Vérification OTS',
      scanToVerify: 'Scanner pour Vérifier'
    },
    verify: {
      pageTitle: 'Vérifier le Document',
      subtitle:
        "Téléchargez un document et son fichier de preuve .ots pour confirmer l'authenticité sur la blockchain Bitcoin",
      verified: 'Vérifié',
      invalid: 'Invalide',
      pending: 'Confirmation en Attente',
      copyHash: 'Copier le Hash',
      viewOnChain: 'Voir sur la Chaîne'
    },
    forum: {
      pageTitle: 'Forum',
      subtitle: "Discutez d'horodatage, de preuves Bitcoin et de documents inviolables.",
      newThread: 'Démarrer un Nouveau Fil',
      threadTitle: 'Titre du fil',
      yourName: 'Votre nom',
      createThread: 'Créer',
      writePost: 'Rédigez votre message…',
      postReply: 'Publier la Réponse',
      backToForum: '← Retour au Forum',
      noDiscussions: 'Pas encore de discussions',
      npubRequired: 'Connectez votre identité Nostr dans Paramètres avant de publier sur le forum.'
    },
    dashboard: {
      welcome: 'Bienvenue sur Satohash',
      welcomeSubtitle:
        'Votre centre de gestion de documents inviolables. Tamponnez, vérifiez et gérez tous vos documents horodatés en un seul endroit.',
      dismiss: 'Ignorer',
      recentActivity: 'Activité Récente',
      quickActions: 'Actions Rapides',
      mirror: 'Réplication mondiale',
      nominal: 'Normal',
      mirrorTip:
        "Votre preuve est répliquée sur plusieurs nœuds géographiques en même temps, de sorte qu'une seule panne de serveur ne peut pas la faire disparaître. Conservez aussi votre propre fichier .ots en lieu sûr.",
      height: 'Hauteur Bitcoin',
      privacy: 'Couche de confidentialité',
      onDevice: "Sur l'appareil",
      privacyTip:
        "Le fichier reste sur votre appareil. Nous ne recevons qu'une empreinte, donc le document lui-même n'est pas montré lors de la vérification.",
      vaultTitle: 'Dark Vault',
      vaultTip:
        "Quand elle est active, le fichier est chiffré en AES-256-GCM dans votre navigateur avant tout traitement. Vous seul avez la clé. Satohash ne peut pas lire le document — nous ne voyons que l'empreinte chiffrée.",
      vaultSub: 'Chiffrée sur cet appareil',
      vaultAes: "Chiffrement AES-256-GCM sur l'appareil",
      vaultKey: 'Votre clé ne quitte pas le navigateur',
      vaultHash: "L'empreinte chiffrée est ancrée à Bitcoin",
      vaultBody:
        "Activez Dark Vault avec l'interrupteur dans la zone de dépôt au-dessus. Le fichier reste privé. Seule la preuve d'horodatage est publique.",
      vaultPhase: "Version précoce — l'interrupteur est dans la zone au-dessus",
      quickAccess: 'Accès rapide',
      stampDoc: 'Horodater un document',
      stampDocSub: "Empreinte et ancrage de n'importe quel fichier",
      verifyProof: 'Vérifier une preuve',
      verifyProofSub: 'Contrôler un horodatage .ots',
      contracts: 'Contrats',
      contractsSub: 'Brouillons locaux',
      devApi: 'API développeur',
      devApiSub: "Clés, webhooks et points d'accès",
      network: 'État du réseau',
      networkTip:
        'Indicateurs en direct des nœuds qui vérifient et copient votre preuve chacun de leur côté. Le vert signifie que tout fonctionne normalement.',
      legal: 'Conformité juridique',
      eidas: 'Droit européen de la signature électronique',
      esign: 'Loi fédérale américaine sur la signature électronique',
      ueta: "Loi d'État uniforme sur les transactions électroniques",
      legalLink: 'Voir le rapport de conformité',
      missionTitle: 'La machine du don',
      missionBody:
        "Chaque ancrage aide à garder une trace publique de ce qui a existé. Satohash est un protocole à but non lucratif. L'argent reçu fait tourner le réseau ouvert de témoins et élargit l'accès.",
      missionLink: 'Lire à propos de Satohash'
    },
    settings: {
      pageTitle: 'Paramètres',
      theme: 'Thème',
      language: 'Langue',
      account: 'Compte',
      notifications: 'Notifications',
      save: 'Enregistrer les Modifications',
      darkMode: 'Mode Sombre',
      lightMode: 'Mode Clair'
    },
    access: {
      signIn: 'Se Connecter',
      title: 'Bienvenue sur Satohash',
      subtitle: "Le standard professionnel de la preuve d'existence ancrée sur Bitcoin",
      getStarted: 'Commencer',
      learnMore: 'En Savoir Plus'
    },
    errors: {
      generic: "Une erreur s'est produite",
      network: 'Erreur réseau — veuillez réessayer',
      hashFailed: 'Échec de la génération du hash',
      stampFailed: 'Échec du tamponnage du document',
      verifyFailed: 'Échec de la vérification',
      loadFailed: 'Échec du chargement'
    },
    footer: {
      verifyAt: 'Vérifiez ce document sur',
      poweredBy: 'Propulsé par OpenTimestamps et Bitcoin',
      createdBy: 'Créé par',
      rights: 'Tous droits réservés'
    }
  },
  de,
  pt,
  sw,
  zh: {
    nav: {
      vault: '保险库',
      stamp: '盖章',
      atlas: '图谱',
      dashboard: '仪表板',
      contracts: '合同',
      settings: '设置',
      developer: '开发者API',
      templates: '模板',
      verify: '验证',
      network: '网络',
      trust: '信任中心'
    },
    stamp: {
      title: '文件盖章',
      subtitle: '文件留下。日历把指纹写入比特币。我们的节点核对那个区块。',
      dropzone: '拖放文件或点击选择',
      hashLabel: 'SHA-256 哈希',
      stamp: '锚定到比特币',
      stamping: '锚定中…',
      success: '已锚定到比特币',
      coSigners: '联署人',
      addCoSigner: '添加联署人'
    },
    vault: {
      title: '证明保险库',
      subtitle: '您的锚定文件',
      titleHero: '证据工作台',
      subtitleHero: '管理您的绝对账本。所有资产均通过密码学锚定在比特币主网。',
      search: '搜索…',
      download: '下载 OTS',
      verify: '验证',
      certificate: '证书',
      pending: '待处理',
      confirmed: '已确认',
      serverUnreachable: '服务器不可达 — 显示此浏览器中的缓存证明。',
      loadMoreFailed: '无法加载更多证明。请检查网络连接后重试。',
      syncOffline: '同步离线队列',
      syncing: '同步中…',
      backupVault: '备份保险库',
      importVault: '导入保险库',
      forensicAudit: '生成取证审计'
    },
    snapper: {
      heroTitle: '捕获并盖章',
      heroSubtitle: '在任何域名被篡改前捕获不可变的取证快照。',
      targetLabel: '目标域名摄取',
      urlPlaceholder: 'https://institutional-archive.org/legal-entry',
      captureButton: '执行取证捕获',
      capturing: '正在初始化爬取…',
      invalidUrl: '请输入有效的 URL'
    },
    common: {
      loading: '加载中…',
      error: '错误',
      retry: '重试',
      cancel: '取消',
      save: '保存',
      close: '关闭',
      back: '返回',
      next: '下一步',
      submit: '提交',
      status: '状态',
      date: '日期',
      actions: '操作'
    },
    landing: {
      heroTitle: '将您的文件锚定到比特币区块链 — 任何人都可核验',
      heroSubtitle: '证明您的文件在某一时刻存在。文件留在您的设备上。Bitcoin 保管回执。',
      heroCta: '立即盖章文件',
      heroCta2: '了解工作原理',
      step1: '本地哈希',
      step2: '锚定到比特币',
      step3: '任何人都可核验',
      socialProof: '在你的设备上哈希。Bitcoin 保存收据。',
      tryTemplate: '免费试用模板',
      features: {
        title: '防篡改文件所需的一切',
        subtitle: '专业级文档时间戳，锚定于 Bitcoin 与开放标准'
      }
    },
    templates: {
      pageTitle: '模板',
      subtitle: '选择模板预填文件并将其锚定到比特币',
      searchPlaceholder: '搜索模板…',
      downloadPdf: '下载 PDF',
      emailPackage: '发送包',
      anchorBitcoin: '锚定到比特币',
      saveVault: '保存到保险库',
      print: '打印文件',
      backToTemplates: '← 返回模板',
      preview: '预览',
      shareLink: '复制分享链接',
      darkMode: '深色模式',
      fieldsComplete: '字段已完成',
      checklist: '检查清单',
      versionHistory: '版本历史',
      restore: '恢复',
      zeroKnowledge: '零知识',
      zeroKnowledgeDesc: '您的文件内容永远不会离开您的设备——只有SHA-256哈希会发送到服务器。',
      progress: '字段已填写'
    },
    contracts: {
      pageTitle: '合同',
      newArtifact: '创建新工件',
      downloadAll: '全部下载',
      statusDraft: '草稿',
      statusSigned: '已签署',
      statusTimestamped: '已加时间戳',
      edit: '编辑',
      delete: '删除',
      inspector: '检查器',
      documentName: '文件名称',
      proofPackage: '证明包',
      emailPackage: '发送包',
      otsQr: 'OTS 验证二维码',
      scanToVerify: '扫描验证'
    },
    verify: {
      pageTitle: '验证文件',
      subtitle: '上传文件及其 .ots 证明文件，在比特币区块链上确认真实性',
      verified: '已验证',
      invalid: '无效',
      pending: '等待确认',
      copyHash: '复制哈希',
      viewOnChain: '在链上查看'
    },
    forum: {
      pageTitle: '论坛',
      subtitle: '讨论时间戳、Bitcoin 证明和防篡改文件。',
      newThread: '发起新话题',
      threadTitle: '话题标题',
      yourName: '您的姓名',
      createThread: '创建',
      writePost: '写下您的帖子…',
      postReply: '发表回复',
      backToForum: '← 返回论坛',
      noDiscussions: '暂无讨论',
      npubRequired: '请先在设置中连接 Nostr 身份，然后再在论坛发帖。'
    },
    dashboard: {
      welcome: '欢迎使用 Satohash',
      welcomeSubtitle: '您的防篡改文件管理中心。在一个地方为文件盖戳、验证并管理所有带时间戳的文件。',
      dismiss: '关闭',
      recentActivity: '最近活动',
      quickActions: '快速操作',
      mirror: '全球镜像',
      nominal: '正常',
      mirrorTip:
        '你的证明会同时复制到多个地区的节点上，因此单一服务器故障不会使其丢失。请同时在安全的地方保存你自己的 .ots 副本。',
      height: 'Bitcoin 高度',
      privacy: '隐私层',
      onDevice: '在设备上',
      privacyTip: '文件留在你的设备上。我们只收到指纹，所以验证时不会显示文件本身。',
      vaultTitle: 'Dark Vault',
      vaultTip:
        '打开后，文件会在任何处理之前于浏览器内用 AES-256-GCM 加密。只有你持有密钥。Satohash 读不到文件，我们只看到加密指纹。',
      vaultSub: '在此设备上加密',
      vaultAes: '在设备上用 AES-256-GCM 加密',
      vaultKey: '你的密钥不离开浏览器',
      vaultHash: '加密指纹锚定到 Bitcoin',
      vaultBody: '用上方投放区里的开关打开 Dark Vault。文件保持私密。只有时间证明是公开的。',
      vaultPhase: '早期版本 — 开关在上方投放区',
      quickAccess: '快速入口',
      stampDoc: '给文件盖章',
      stampDocSub: '为任意文件做指纹并锚定',
      verifyProof: '核验一份证明',
      verifyProofSub: '检查 .ots 时间戳',
      contracts: '合同',
      contractsSub: '本地草稿',
      devApi: '开发者 API',
      devApiSub: '密钥、webhook 和接口',
      network: '网络状态',
      networkTip: '这些节点各自核验并复制你的证明。绿色表示一切正常。',
      legal: '法律符合性',
      eidas: '欧盟电子签名法',
      esign: '美国联邦电子签名法',
      ueta: '美国各州统一电子交易法',
      legalLink: '查看合规报告',
      missionTitle: '给予机器',
      missionBody:
        '每一次锚定都帮助留下一份公开的存在记录。Satohash 是非营利协议。收到的钱用于维持开放的见证网络，并让更多人用上它。',
      missionLink: '阅读关于 Satohash'
    },
    settings: {
      pageTitle: '设置',
      theme: '主题',
      language: '语言',
      account: '账户',
      notifications: '通知',
      save: '保存更改',
      darkMode: '深色模式',
      lightMode: '浅色模式'
    },
    access: {
      signIn: '登录',
      title: '欢迎使用 Satohash',
      subtitle: '锚定于 Bitcoin 的存在性证明的专业标准',
      getStarted: '开始使用',
      learnMore: '了解更多'
    },
    errors: {
      generic: '出现错误',
      network: '网络错误 — 请重试',
      hashFailed: '哈希生成失败',
      stampFailed: '文件盖章失败',
      verifyFailed: '验证失败',
      loadFailed: '加载失败'
    },
    footer: {
      verifyAt: '在此验证本文件',
      poweredBy: '由 OpenTimestamps 和比特币驱动',
      createdBy: '创建者',
      rights: '保留所有权利'
    }
  },
  ar: {
    nav: {
      vault: 'الخزنة',
      stamp: 'ختم',
      atlas: 'الأطلس',
      dashboard: 'لوحة القيادة',
      contracts: 'العقود',
      settings: 'الإعدادات',
      developer: 'واجهة برمجية',
      templates: 'القوالب',
      verify: 'التحقق',
      trust: 'مركز الثقة'
    },
    stamp: {
      title: 'توثيق المستند',
      subtitle: 'ربط تجزئة SHA-256 بسلسلة كتل Bitcoin',
      dropzone: 'أسقط ملفاً أو انقر للتحديد',
      hashLabel: 'تجزئة SHA-256',
      stamp: 'ختم على Bitcoin',
      stamping: 'جارٍ الختم…',
      success: 'تم الربط بـ Bitcoin',
      coSigners: 'المشاركون في التوقيع',
      addCoSigner: 'إضافة موقّع مشارك'
    },
    vault: {
      title: 'خزنة الأدلة',
      subtitle: 'مستنداتك المثبتة',
      titleHero: 'منصة الأدلة',
      subtitleHero: 'أدر سجلّك المطلق. جميع الأصول مثبتة تشفيرياً على شبكة Bitcoin.',
      search: 'بحث…',
      download: 'تنزيل OTS',
      verify: 'تحقق',
      certificate: 'شهادة',
      pending: 'معلّق',
      confirmed: 'مؤكد',
      serverUnreachable: 'الخادم غير متاح — عرض الأدلة المخزنة مؤقتاً في هذا المتصفح.',
      loadMoreFailed: 'تعذر تحميل المزيد من الأدلة. تحقق من اتصالك وحاول مرة أخرى.',
      syncOffline: 'مزامنة قائمة الانتظار دون اتصال',
      syncing: 'جارٍ المزامنة…',
      backupVault: 'نسخ الخزنة احتياطياً',
      importVault: 'استيراد الخزنة',
      forensicAudit: 'إنشاء تدقيق جنائي'
    },
    snapper: {
      heroTitle: 'التقاط وختم',
      heroSubtitle: 'التقط لقطات جنائية ثابتة لأي نطاق قبل تعديله.',
      targetLabel: 'إدخال النطاق المستهدف',
      urlPlaceholder: 'https://institutional-archive.org/legal-entry',
      captureButton: 'تنفيذ الالتقاط الجنائي',
      capturing: 'جارٍ تهيئة الزحف…',
      invalidUrl: 'يرجى إدخال عنوان URL صالح'
    },
    common: {
      loading: 'جارٍ التحميل…',
      error: 'خطأ',
      retry: 'إعادة المحاولة',
      cancel: 'إلغاء',
      save: 'حفظ',
      close: 'إغلاق',
      back: 'رجوع',
      next: 'التالي',
      submit: 'إرسال',
      status: 'الحالة',
      date: 'التاريخ',
      actions: 'إجراءات'
    },
    landing: {
      heroTitle: 'ربط مستنداتك بـ Bitcoin — إلى الأبد',
      heroSubtitle:
        'أنشئ دليلاً تشفيرياً على وجود مستنداتك في وقت محدد. بدون كشف المحتوى. محمي من التلاعب. موثّق بواسطة سلسلة كتل Bitcoin.',
      heroCta: 'ختم مستند الآن',
      heroCta2: 'اكتشف كيف يعمل',
      step1: 'تجزئة محلية',
      step2: 'ربط بـ Bitcoin',
      step3: 'إثبات دائم',
      socialProof: 'جزّئ الملف على جهازك. Bitcoin يحتفظ بالإيصال.',
      tryTemplate: 'جرّب قالباً مجاناً',
      features: {
        title: 'كل ما تحتاجه لمستندات محمية من التلاعب',
        subtitle: 'توثيق احترافي مدعوم بـ Bitcoin والمعايير المفتوحة'
      }
    },
    templates: {
      pageTitle: 'قوالب التوثيق الرسمي',
      subtitle: 'اختر قالباً لملء مستندك مسبقاً وربطه بـ Bitcoin',
      searchPlaceholder: 'البحث في القوالب…',
      downloadPdf: 'تنزيل PDF',
      emailPackage: 'إرسال الحزمة بالبريد',
      anchorBitcoin: 'ربط بـ Bitcoin',
      saveVault: 'حفظ في الخزنة',
      print: 'طباعة المستند',
      backToTemplates: '← العودة إلى القوالب',
      preview: 'معاينة',
      shareLink: 'نسخ رابط المشاركة',
      darkMode: 'الوضع الداكن',
      fieldsComplete: 'الحقول المكتملة',
      checklist: 'قائمة التحقق',
      versionHistory: 'سجل الإصدارات',
      restore: 'استعادة',
      zeroKnowledge: 'معرفة صفرية',
      zeroKnowledgeDesc: 'لا يغادر محتوى مستندك جهازك أبداً — يُرسل فقط تجزئة SHA-256 إلى الخادم.',
      progress: 'من الحقول مملوءة'
    },
    contracts: {
      pageTitle: 'العقود',
      newArtifact: 'إنشاء حزمة جديدة',
      downloadAll: 'تنزيل الكل',
      statusDraft: 'مسودة',
      statusSigned: 'موقّع',
      statusTimestamped: 'مُختوم زمنياً',
      edit: 'تعديل',
      delete: 'حذف',
      inspector: 'الفاحص',
      documentName: 'اسم المستند',
      proofPackage: 'حزمة الإثبات',
      emailPackage: 'إرسال الحزمة بالبريد',
      otsQr: 'رمز QR للتحقق OTS',
      scanToVerify: 'امسح للتحقق'
    },
    verify: {
      pageTitle: 'التحقق من المستند',
      subtitle: 'قم بتحميل مستند وملف الإثبات .ots الخاص به لتأكيد صحته على سلسلة كتل Bitcoin',
      verified: 'تم التحقق',
      invalid: 'غير صالح',
      pending: 'في انتظار التأكيد',
      copyHash: 'نسخ التجزئة',
      viewOnChain: 'عرض على السلسلة'
    },
    forum: {
      pageTitle: 'المنتدى',
      subtitle: 'ناقش التوثيق الرسمي وأدلة Bitcoin والمستندات المحمية من التلاعب.',
      newThread: 'بدء موضوع جديد',
      threadTitle: 'عنوان الموضوع',
      yourName: 'اسمك',
      createThread: 'إنشاء',
      writePost: 'اكتب مشاركتك…',
      postReply: 'نشر الرد',
      backToForum: '← العودة إلى المنتدى',
      noDiscussions: 'لا توجد مناقشات بعد',
      npubRequired: 'اربط هوية Nostr الخاصة بك في الإعدادات قبل النشر في المنتدى.'
    },
    dashboard: {
      welcome: 'مرحباً بك في Satohash',
      welcomeSubtitle:
        'مركزك لإدارة المستندات المحمية من التلاعب. قم بالختم والتحقق وإدارة جميع مستنداتك الموثقة في مكان واحد.',
      dismiss: 'إغلاق',
      recentActivity: 'النشاط الأخير',
      quickActions: 'إجراءات سريعة'
    },
    settings: {
      pageTitle: 'الإعدادات',
      theme: 'السمة',
      language: 'اللغة',
      account: 'الحساب',
      notifications: 'الإشعارات',
      save: 'حفظ التغييرات',
      darkMode: 'الوضع الداكن',
      lightMode: 'الوضع الفاتح'
    },
    access: {
      signIn: 'تسجيل الدخول',
      title: 'مرحباً بك في Satohash',
      subtitle: 'المعيار الاحترافي للتوثيق الرسمي للمستندات المرتبطة بـ Bitcoin',
      getStarted: 'ابدأ الآن',
      learnMore: 'اعرف المزيد'
    },
    errors: {
      generic: 'حدث خطأ ما',
      network: 'خطأ في الشبكة — يرجى المحاولة مرة أخرى',
      hashFailed: 'فشل توليد التجزئة',
      stampFailed: 'فشل ختم المستند',
      verifyFailed: 'فشل التحقق',
      loadFailed: 'فشل التحميل'
    },
    footer: {
      verifyAt: 'تحقق من هذا المستند على',
      poweredBy: 'مدعوم بـ OpenTimestamps و Bitcoin',
      createdBy: 'أنشأه',
      rights: 'جميع الحقوق محفوظة'
    }
  }
}

export const I18nContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: (_section, key) => key,
  dir: 'ltr'
})

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLang)

  const applyDom = useCallback((code) => {
    const meta = getLanguageMeta(code)
    document.documentElement.lang = code === 'zh' ? 'zh-Hans' : code
    document.documentElement.dir = meta.dir
    syncLangToUrl(code)
  }, [])

  /** Load locale bundle first, then switch i18next + React state. */
  const setLang = useCallback(
    async (rawCode) => {
      const code = normalizeLang(rawCode)
      try {
        // Static path — setup already loaded with I18nProvider
        const { switchAppLanguage } = await import('./setup.js')
        await switchAppLanguage(code)
      } catch (err) {
        console.warn('[i18n] switchAppLanguage failed, falling back', err)
        try {
          await i18n.changeLanguage(code)
        } catch {
          /* ignore */
        }
      }
      setLangState(code)
      localStorage.setItem(STORAGE_KEY, code)
      applyDom(code)
      // Force react-i18next subscribers if language string already matched
      if (normalizeLang(i18n.language) === code) {
        try {
          await i18n.changeLanguage(code)
        } catch {
          /* ignore */
        }
      }
      return code
    },
    [applyDom]
  )

  // Boot: align i18next + DOM with resolved initial language
  useEffect(() => {
    setLang(getInitialLang())
  }, [setLang])

  // Keep React state in sync when i18next changes elsewhere
  useEffect(() => {
    const onChange = (lng) => {
      const code = normalizeLang(lng)
      setLangState((prev) => (prev === code ? prev : code))
      applyDom(code)
    }
    i18n.on('languageChanged', onChange)
    return () => i18n.off('languageChanged', onChange)
  }, [applyDom])

  // React to ?lang= changes (back/forward, shared links)
  useEffect(() => {
    const onPopState = () => {
      const fromUrl = new URLSearchParams(window.location.search).get('lang')
      if (fromUrl) setLang(fromUrl)
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [setLang])

  const t = (section, key) => {
    const i18nKey = `${section}.${key}`
    const fromI18n = i18n.t(i18nKey, { defaultValue: '' })
    if (fromI18n && fromI18n !== i18nKey) return fromI18n
    return translations[lang]?.[section]?.[key] ?? translations.en?.[section]?.[key] ?? key
  }

  const dir = getLanguageMeta(lang).dir

  return <I18nContext.Provider value={{ lang, setLang, t, dir }}>{children}</I18nContext.Provider>
}

export const useI18n = () => useContext(I18nContext)
