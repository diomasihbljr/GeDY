
<script setup>
const navigation = [
  {
    name: 'Dashboard',
    path: '/',
    symbol: '◫'
  },
  {
    name: 'Profile',
    path: '/profile',
    symbol: '○'
  },
  {
    name: 'Settings',
    path: '/settings',
    symbol: '⚙'
  }
]
</script>

<template>
  <aside class="sidebar">
    <div class="brand">
      <span class="brand-mark">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M4.5 7L6.5 9L10 5.5M13 7H20M4.5 16L6.5 18L10 14.5M13 16H20"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
      <span class="brand-name">GeDY</span>
      <span class="brand-tagline">Gerak Dulu Yuk!</span>
    </div>

    <div class="sidebar-action">
      <span class="section-label">WORKSPACE</span>

      <nav class="navigation">
        <RouterLink
          v-for="item in navigation"
          :key="item.path"
          :to="item.path"
          class="nav-link"
          active-class="active"
          exact-active-class="active"
        >
          <span class="nav-symbol">{{ item.symbol }}</span>
          <span>{{ item.name }}</span>
        </RouterLink>
      </nav>
    </div>

    <div class="sidebar-footer">
      <span class="footer-dot"></span>
      <span>Personal Workspace</span>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 245px;
  min-height: 100vh;
  background: var(--color-surface);
  border-right: 1px solid var(--color-border);

  display: flex;
  flex-direction: column;

  padding: 32px 22px;
  flex-shrink: 0;
}

.brand {
  display: flex;
  align-items: center;
  gap: 11px;
  margin-bottom: 64px;
}

.brand-mark {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;

  background: var(--color-primary);
  color: white;
  border-radius: 11px;
  flex-shrink: 0;
}

.brand-mark svg {
  width: 21px;
  height: 21px;
}

.brand-name {
  font-size: 21px;
  font-weight: 600;
  letter-spacing: -1px;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.brand-name {
  color: var(--color-text);
  font-size: 20px;
  font-weight: 700;
}

.brand-tagline {
  margin-top: 3px;
  color: var(--color-muted);
  font-size: 10px;
  font-weight: 500;
}

.section-label {
  font-size: 11px;
  letter-spacing: 2px;
  font-weight: 600;
  color: var(--color-muted);
}

.navigation {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-top: 18px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 13px;

  padding: 12px 14px;
  border-radius: var(--radius-sm);

  font-size: 13px;
  font-weight: 500;
  color: var(--color-muted);

  transition: background 0.2s, color 0.2s;
}

.nav-link:hover {
  background: var(--color-background);
  color: var(--color-text);
}

.nav-link.active {
  background: var(--color-background);
  color: var(--color-primary-hover);
  font-weight: 600;
}

.nav-symbol {
  width: 20px;
  text-align: center;
  font-size: 17px;
}

.sidebar-footer {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: auto;

  font-size: 11px;
  color: var(--color-muted);
}

.footer-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--color-primary);
}

/* Tablet */
@media (max-width: 900px) and (min-width: 601px) {
  .sidebar {
    width: 200px;
    padding: 28px 16px;
  }

  .brand {
    margin-bottom: 45px;
  }
}

/* Mobile */
@media (max-width: 600px) {
  .sidebar {
    width: 100%;
    min-height: auto;
    padding: 16px 18px;

    border-right: none;
    border-bottom: 1px solid var(--color-border);
  }

  .brand {
    margin-bottom: 18px;
  }

  .sidebar-action {
    width: 100%;
  }

  .section-label,
  .sidebar-footer {
    display: none;
  }

  .navigation {
    flex-direction: row;
    gap: 8px;
    margin-top: 0;
  }

  .nav-link {
    flex: 1;
    justify-content: center;
    gap: 7px;
    padding: 10px 7px;
    font-size: 12px;
  }

  .nav-symbol {
    width: auto;
    font-size: 15px;
  }
}

@media (max-width: 360px) {
  .sidebar {
    padding: 14px;
  }

  .navigation {
    gap: 5px;
  }

  .nav-link {
    gap: 5px;
    padding: 9px 5px;
    font-size: 11px;
  }
}
</style>
